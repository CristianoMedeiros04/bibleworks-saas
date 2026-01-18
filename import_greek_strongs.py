#!/usr/bin/env python3
"""
Import Greek Strong's numbers from TAGNT files into word_strongs_mapping table
"""

import sqlite3
import re
from pathlib import Path

DB_PATH = "bibleworks_complete_v2.1.db"
TAGNT_FILES = [
    "tagnt_mat_jhn.txt",
    "tagnt_act_rev.txt"
]

def parse_reference(ref_str):
    """
    Parse reference like 'Mat.1.1#01' into book, chapter, verse, position
    Returns: (book_code, chapter, verse, position)
    """
    # Extract book, chapter, verse, and word position
    match = re.match(r'([A-Za-z123]+)\.(\d+)\.(\d+)#(\d+)', ref_str)
    if not match:
        return None
    
    book_abbrev, chapter, verse, position = match.groups()
    
    # Map TAGNT book codes to our database codes
    book_map = {
        'Mat': 'Mat', 'Mrk': 'Mar', 'Luk': 'Luk', 'Jhn': 'Joh',
        'Act': 'Act', 'Rom': 'Rom', '1Co': '1Co', '2Co': '2Co',
        'Gal': 'Gal', 'Eph': 'Eph', 'Php': 'Phi', 'Col': 'Col',
        '1Th': '1Th', '2Th': '2Th', '1Ti': '1Ti', '2Ti': '2Ti',
        'Tit': 'Tit', 'Phm': 'Phm', 'Heb': 'Heb', 'Jas': 'Jam',
        '1Pe': '1Pe', '2Pe': '2Pe', '1Jn': '1Jo', '2Jn': '2Jo',
        '3Jn': '3Jo', 'Jud': 'Jud', 'Rev': 'Rev'
    }
    
    book_code = book_map.get(book_abbrev, book_abbrev)
    return (book_code, int(chapter), int(verse), int(position))

def extract_strongs(grammar_field):
    """
    Extract Strong's number from grammar field like 'G0976=N-NSF' or 'G2424G=N-GSM-P'
    Returns: Strong's number without prefix (e.g., 'G0976' or 'G2424G')
    """
    match = re.match(r'(G\d+[A-Z]?)', grammar_field)
    if match:
        return match.group(1)
    return None

def get_verse_id(conn, book_code, chapter, verse):
    """Get verse_id from verses table"""
    cursor = conn.cursor()
    cursor.execute("""
        SELECT v.verse_id 
        FROM verses v
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE b.book_code = ? AND c.chapter_number = ? AND v.verse_number = ?
    """, (book_code, chapter, verse))
    
    result = cursor.fetchone()
    return result[0] if result else None

def process_tagnt_file(filepath, conn):
    """Process a TAGNT file and extract Strong's numbers"""
    print(f"\nProcessing {filepath}...")
    
    with open(filepath, 'r', encoding='utf-8-sig') as f:
        lines = f.readlines()
    
    # Skip header lines (first ~95 lines)
    data_lines = [line for line in lines if line.strip() and '\t' in line and re.match(r'[A-Za-z123]+\.\d+\.\d+#\d+', line)]
    
    print(f"Found {len(data_lines)} data lines")
    
    records = []
    current_verse_data = {}
    
    for line in data_lines:
        fields = line.strip().split('\t')
        if len(fields) < 4:
            continue
        
        ref_str = fields[0]
        greek_word = fields[1].split('(')[0].strip() if '(' in fields[1] else fields[1].strip()
        grammar = fields[3]
        
        # Parse reference
        parsed = parse_reference(ref_str)
        if not parsed:
            continue
        
        book_code, chapter, verse, position = parsed
        
        # Extract Strong's number
        strongs = extract_strongs(grammar)
        if not strongs:
            continue
        
        # Get verse_id
        verse_id = get_verse_id(conn, book_code, chapter, verse)
        if not verse_id:
            print(f"Warning: Could not find verse_id for {book_code} {chapter}:{verse}")
            continue
        
        # Group by verse_id and position
        key = (verse_id, position - 1)  # Position is 0-indexed in our DB
        
        if key not in current_verse_data:
            current_verse_data[key] = {
                'verse_id': verse_id,
                'word_position': position - 1,
                'strongs_numbers': strongs,
                'hebrew_word': greek_word,
                'transliteration': '',
                'english_gloss': ''
            }
        else:
            # If multiple Strong's for same position, append
            existing = current_verse_data[key]['strongs_numbers']
            if strongs not in existing:
                current_verse_data[key]['strongs_numbers'] += f',{strongs}'
    
    # Convert to list
    records = list(current_verse_data.values())
    print(f"Extracted {len(records)} word records")
    
    return records

def import_to_database(records, conn):
    """Import records into word_strongs_mapping table"""
    cursor = conn.cursor()
    
    print(f"\nImporting {len(records)} records...")
    
    # Insert records
    inserted = 0
    skipped = 0
    
    for record in records:
        try:
            cursor.execute("""
                INSERT OR IGNORE INTO word_strongs_mapping 
                (verse_id, word_position, strongs_numbers, hebrew_word, transliteration, english_gloss)
                VALUES (?, ?, ?, ?, ?, ?)
            """, (
                record['verse_id'],
                record['word_position'],
                record['strongs_numbers'],
                record['hebrew_word'],
                record['transliteration'],
                record['english_gloss']
            ))
            
            if cursor.rowcount > 0:
                inserted += 1
            else:
                skipped += 1
                
        except sqlite3.Error as e:
            print(f"Error inserting record: {e}")
            print(f"Record: {record}")
    
    conn.commit()
    print(f"Inserted: {inserted}, Skipped (duplicates): {skipped}")

def main():
    # Connect to database
    conn = sqlite3.connect(DB_PATH)
    
    all_records = []
    
    # Process each TAGNT file
    for filepath in TAGNT_FILES:
        if not Path(filepath).exists():
            print(f"Warning: {filepath} not found, skipping...")
            continue
        
        records = process_tagnt_file(filepath, conn)
        all_records.extend(records)
    
    # Import all records
    if all_records:
        import_to_database(all_records, conn)
    
    # Verify import
    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM word_strongs_mapping WHERE strongs_numbers LIKE 'G%'")
    greek_count = cursor.fetchone()[0]
    print(f"\n✓ Total Greek words in database: {greek_count}")
    
    cursor.execute("SELECT COUNT(*) FROM word_strongs_mapping WHERE strongs_numbers LIKE 'H%'")
    hebrew_count = cursor.fetchone()[0]
    print(f"✓ Total Hebrew words in database: {hebrew_count}")
    
    conn.close()
    print("\n✓ Import completed successfully!")

if __name__ == "__main__":
    main()
