#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Reimportação do Metzger's Textual Commentary com correção de encoding grego.
Converte texto Bwgrkl para Unicode grego correto.
"""

import re
import os
import sys
from pathlib import Path
from urllib.parse import urlparse
from bs4 import BeautifulSoup
import mysql.connector

# Importar conversor Bwgrkl
sys.path.append(str(Path(__file__).parent))
from bwgrkl_converter import convert_bwgrkl_to_unicode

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
        import subprocess
        result = subprocess.run(
            ["node", "-e", "require('dotenv').config(); console.log(process.env.DATABASE_URL)"],
            cwd="/home/ubuntu/bibleworks_saas",
            capture_output=True,
            text=True
        )
        db_url = result.stdout.strip().split('\n')[-1]
        parsed = urlparse(db_url)
        database = parsed.path.lstrip('/').split('?')[0]
        
        return mysql.connector.connect(
            host=parsed.hostname,
            port=parsed.port or 3306,
            user=parsed.username,
            password=parsed.password,
            database=database,
            ssl_disabled=False
        )
    except Exception as e:
        print(f"❌ Error connecting to database: {e}")
        sys.exit(1)

def convert_bwgrkl_in_html(html_content):
    """
    Converte todo texto Bwgrkl em HTML para Unicode grego.
    Processa tags <font face="Bwgrkl"> e converte o conteúdo.
    """
    soup = BeautifulSoup(html_content, 'html.parser')
    
    # Encontrar todas as tags font com face="Bwgrkl"
    bwgrkl_fonts = soup.find_all('font', {'face': 'Bwgrkl'})
    
    for font_tag in bwgrkl_fonts:
        # Pegar texto original em Bwgrkl
        bwgrkl_text = font_tag.get_text()
        
        # Converter para Unicode grego
        unicode_text = convert_bwgrkl_to_unicode(bwgrkl_text)
        
        # Substituir o conteúdo
        font_tag.string = unicode_text
        
        # Remover atributo face="Bwgrkl" e adicionar classe grega
        del font_tag['face']
        font_tag['class'] = font_tag.get('class', []) + ['greek-text']
    
    return str(soup)

def clean_html_for_storage(html_content):
    """Clean and prepare HTML for storage"""
    # Converter texto Bwgrkl para Unicode
    html_content = convert_bwgrkl_in_html(html_content)
    
    # Convert relative image paths to absolute
    html_content = re.sub(
        r'src="(bbw-metzger[^"]+)"',
        r'src="/aparatos/metzger/\1"',
        html_content
    )
    
    # Convert javascript links to data attributes
    html_content = re.sub(
        r'href="javascript:BwRef\(\'([^\']+)\'\)"',
        r'href="#" data-bible-ref="\1"',
        html_content
    )
    
    return html_content

def parse_verse_entry(verse_html):
    """Parse a single verse entry"""
    soup = BeautifulSoup(verse_html, 'html.parser')
    
    # Extract verse reference
    verse_anchor = soup.find('a', {'name': True})
    if not verse_anchor:
        return None
    
    verse_ref = verse_anchor.get('name')
    
    # Skip non-verse anchors
    if not re.match(r'^[0-9]+[.:]', verse_ref):
        return None
    
    # Parse verse reference
    try:
        if re.match(r'^\d+:\d+[–-]\d+\.\d+', verse_ref):
            match = re.match(r'^(\d+):(\d+)', verse_ref)
            chapter = int(match.group(1))
            verse = int(match.group(2))
            verse_end = None
        elif '.' in verse_ref and ('-' in verse_ref or '–' in verse_ref):
            parts = verse_ref.replace('–', '-').split('.')
            chapter = int(parts[0])
            verse_range = parts[1].split('-')
            verse = int(verse_range[0])
            verse_end = int(verse_range[1]) if len(verse_range) > 1 else None
        elif '.' in verse_ref:
            parts = verse_ref.split('.')
            chapter = int(parts[0])
            verse = int(parts[1])
            verse_end = None
        elif ':' in verse_ref:
            parts = verse_ref.split(':')
            chapter = int(parts[0])
            verse = int(parts[1])
            verse_end = None
        else:
            return None
    except (ValueError, IndexError, AttributeError):
        return None
    
    # Extract Greek text and convert Bwgrkl to Unicode
    greek_fonts = soup.find_all('font', {'face': 'Bwgrkl'})
    if greek_fonts:
        greek_texts = []
        for font in greek_fonts:
            bwgrkl_text = font.get_text()
            unicode_text = convert_bwgrkl_to_unicode(bwgrkl_text)
            greek_texts.append(unicode_text)
        greek_text = ' '.join(greek_texts)
    else:
        greek_text = None
    
    # Extract rating
    rating_match = re.search(r'\{([ABC])\}', verse_html)
    rating = rating_match.group(1) if rating_match else None
    
    # Extract ref_id
    ref_anchor = soup.find('a', {'name': re.compile(r'^ref\d+$')})
    ref_id = ref_anchor.get('name') if ref_anchor else None
    
    # Get full commentary with converted Greek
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

def expand_verse_ranges(entries):
    """Expand verse ranges into individual entries"""
    expanded = []
    for entry in entries:
        if entry['verse_end'] and entry['verse_end'] > entry['verse']:
            # Criar entrada para cada versículo no range
            for v in range(entry['verse'], entry['verse_end'] + 1):
                expanded_entry = entry.copy()
                expanded_entry['verse'] = v
                expanded_entry['verse_end'] = None
                expanded.append(expanded_entry)
        else:
            expanded.append(entry)
    return expanded

def main():
    """Main reimport function"""
    base_dir = Path("/home/ubuntu/aparatos_criticos/metzger")
    
    print("🔄 Reimportando Metzger com correção de encoding grego...\n")
    
    # Conectar ao banco
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Limpar entradas antigas do Metzger
    print("🗑️  Removendo entradas antigas...")
    cursor.execute("DELETE FROM critical_apparatus WHERE apparatus_type = 'metzger'")
    conn.commit()
    print(f"   ✅ Removidas {cursor.rowcount} entradas antigas\n")
    
    # Preparar query de inserção
    insert_query = """
    INSERT INTO critical_apparatus 
    (apparatus_type, book, chapter, verse, greek_text, rating, commentary, ref_id)
    VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
    """
    
    total_entries = 0
    total_expanded = 0
    
    for ch_num, book_name in BOOK_MAPPING.items():
        file_name = f"bbw-metzger-ch{ch_num:02d}.htm"
        file_path = base_dir / file_name
        
        if not file_path.exists():
            print(f"⚠️  Arquivo não encontrado: {file_name}")
            continue
        
        print(f"📖 Processando {book_name} ({file_name})...")
        
        entries = parse_chapter_file(file_path, book_name)
        
        if entries:
            # Expandir ranges de versículos
            expanded_entries = expand_verse_ranges(entries)
            
            # Inserir no banco
            for entry in expanded_entries:
                cursor.execute(insert_query, (
                    'metzger',
                    book_name,
                    entry['chapter'],
                    entry['verse'],
                    entry['greek_text'],
                    entry['rating'],
                    entry['commentary'],
                    entry['ref_id']
                ))
            
            conn.commit()
            total_entries += len(entries)
            total_expanded += len(expanded_entries)
            print(f"   ✅ {len(entries)} entradas → {len(expanded_entries)} versículos individuais")
        else:
            print(f"   ⚠️  Nenhuma entrada encontrada")
    
    cursor.close()
    conn.close()
    
    print(f"\n✨ Reimportação concluída!")
    print(f"   📊 Total de entradas originais: {total_entries}")
    print(f"   📊 Total de versículos individuais: {total_expanded}")
    print(f"   ✅ Texto grego convertido de Bwgrkl para Unicode!")

if __name__ == "__main__":
    main()
