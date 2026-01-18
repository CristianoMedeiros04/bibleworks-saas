#!/usr/bin/env python3
"""
Parser for Metzger's Textual Commentary on the Greek NT
Extracts verse entries and commentary from HTML files
"""

import re
import os
import sys
from pathlib import Path
from urllib.parse import urlparse, parse_qs
from bs4 import BeautifulSoup
import mysql.connector
from mysql.connector import Error

# Book mapping: chapter file number -> book name
BOOK_MAPPING = {
    1: "Matthew", 2: "Mark", 3: "Luke", 4: "John",
    5: "Acts", 6: "Romans", 7: "1 Corinthians", 8: "2 Corinthians",
    9: "Galatians", 10: "Ephesians", 11: "Philippians", 12: "Colossians",
    13: "1 Thessalonians", 14: "2 Thessalonians", 15: "1 Timothy", 16: "2 Timothy",
    17: "Titus", 18: "Philemon", 19: "Hebrews", 20: "James",
    21: "1 Peter", 22: "2 Peter", 23: "1 John", 24: "2 John",
    25: "3 John", 26: "Jude", 27: "Revelation"
}

def get_db_connection():
    """Get MySQL connection from environment"""
    try:
        # Get DATABASE_URL from environment
        import subprocess
        result = subprocess.run(
            ["node", "-e", "require('dotenv').config(); console.log(process.env.DATABASE_URL)"],
            cwd="/home/ubuntu/bibleworks_saas",
            capture_output=True,
            text=True
        )
        db_url = result.stdout.strip().split('\n')[-1]  # Get last line (actual URL)
        
        # Parse mysql://user:pass@host:port/dbname?ssl=...
        parsed = urlparse(db_url)
        
        # Extract database name (remove query string)
        database = parsed.path.lstrip('/')
        if '?' in database:
            database = database.split('?')[0]
        
        return mysql.connector.connect(
            host=parsed.hostname,
            port=parsed.port or 3306,
            user=parsed.username,
            password=parsed.password,
            database=database,
            ssl_disabled=False
        )
    except Exception as e:
        print(f"Error connecting to database: {e}")
        sys.exit(1)

def clean_html_for_storage(html_content):
    """Clean and prepare HTML for storage"""
    # Convert relative image paths to absolute
    html_content = re.sub(
        r'src="(bbw-metzger[^"]+)"',
        r'src="/aparatos/metzger/\1"',
        html_content
    )
    
    # Convert javascript links to data attributes for later handling
    html_content = re.sub(
        r'href="javascript:BwRef\(\'([^\']+)\'\)"',
        r'href="#" data-bible-ref="\1"',
        html_content
    )
    
    return html_content

def parse_verse_entry(verse_html):
    """Parse a single verse entry"""
    soup = BeautifulSoup(verse_html, 'html.parser')
    
    # Extract verse reference from anchor name
    verse_anchor = soup.find('a', {'name': True})
    if not verse_anchor:
        return None
    
    verse_ref = verse_anchor.get('name')  # e.g., "1.11", "5.4-5", "2:47–3.1"
    
    # Skip non-verse anchors (page numbers, footnotes, etc.)
    if not re.match(r'^[0-9]+[.:]', verse_ref):
        return None
    
    # Parse verse reference - handle multiple formats
    try:
        # Format: "2:47–3.1" or "2:47-3.1" (cross-chapter range)
        if re.match(r'^\d+:\d+[–-]\d+\.\d+', verse_ref):
            # Skip cross-chapter ranges for now (complex to handle)
            match = re.match(r'^(\d+):(\d+)', verse_ref)
            chapter = int(match.group(1))
            verse = int(match.group(2))
            verse_end = None
        # Format: "5.4-5" (same chapter range)
        elif '.' in verse_ref and ('-' in verse_ref or '–' in verse_ref):
            parts = verse_ref.replace('–', '-').split('.')
            chapter = int(parts[0])
            verse_range = parts[1].split('-')
            verse = int(verse_range[0])
            verse_end = int(verse_range[1]) if len(verse_range) > 1 else None
        # Format: "1.11" (single verse)
        elif '.' in verse_ref:
            parts = verse_ref.split('.')
            chapter = int(parts[0])
            verse = int(parts[1])
            verse_end = None
        # Format: "1:11" (alternative single verse)
        elif ':' in verse_ref:
            parts = verse_ref.split(':')
            chapter = int(parts[0])
            verse = int(parts[1])
            verse_end = None
        else:
            return None
    except (ValueError, IndexError, AttributeError):
        # Skip entries with unparseable references
        return None
    
    # Extract Greek text (in Bwgrkl font)
    greek_fonts = soup.find_all('font', {'face': 'Bwgrkl'})
    greek_text = ' '.join([f.get_text() for f in greek_fonts]) if greek_fonts else None
    
    # Extract rating {A}, {B}, {C}
    rating_match = re.search(r'\{([ABC])\}', verse_html)
    rating = rating_match.group(1) if rating_match else None
    
    # Extract ref_id
    ref_anchor = soup.find('a', {'name': re.compile(r'^ref\d+$')})
    ref_id = ref_anchor.get('name') if ref_anchor else None
    
    # Get full commentary (everything after the verse marker)
    commentary_html = str(soup)
    
    return {
        'chapter': chapter,
        'verse': verse,
        'verse_end': verse_end,
        'greek_text': greek_text,
        'rating': rating,
        'ref_id': ref_id,
        'commentary': clean_html_for_storage(commentary_html)
    }

def parse_chapter_file(file_path, book_name):
    """Parse a single chapter HTML file"""
    with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    
    # Find all verse entries using regex
    verse_pattern = r'<p class="ver">.*?(?=<p class="ver">|</body>|$)'
    
    entries = []
    matches = re.finditer(verse_pattern, content, re.DOTALL)
    
    for match in matches:
        verse_html = match.group(0)
        entry = parse_verse_entry(verse_html)
        if entry:
            entry['book'] = book_name
            entries.append(entry)
    
    return entries

def import_to_database(entries):
    """Import parsed entries to MySQL database"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    insert_query = """
    INSERT INTO critical_apparatus 
    (apparatus_type, book, chapter, verse, verse_end, greek_text, rating, commentary, ref_id)
    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
    """
    
    for entry in entries:
        cursor.execute(insert_query, (
            'metzger',
            entry['book'],
            entry['chapter'],
            entry['verse'],
            entry['verse_end'],
            entry['greek_text'],
            entry['rating'],
            entry['commentary'],
            entry['ref_id']
        ))
    
    conn.commit()
    cursor.close()
    conn.close()
    
    return len(entries)

def main():
    """Main parser function"""
    base_dir = Path("/home/ubuntu/aparatos_criticos/metzger")
    
    print("🔍 Parsing Metzger's Textual Commentary...")
    
    total_entries = 0
    
    for ch_num, book_name in BOOK_MAPPING.items():
        file_name = f"bbw-metzger-ch{ch_num:02d}.htm"
        file_path = base_dir / file_name
        
        if not file_path.exists():
            print(f"⚠️  File not found: {file_name}")
            continue
        
        print(f"📖 Processing {book_name} ({file_name})...")
        
        entries = parse_chapter_file(file_path, book_name)
        
        if entries:
            count = import_to_database(entries)
            total_entries += count
            print(f"   ✅ Imported {count} entries")
        else:
            print(f"   ⚠️  No entries found")
    
    print(f"\n✨ Total entries imported: {total_entries}")

if __name__ == "__main__":
    main()
