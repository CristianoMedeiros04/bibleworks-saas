#!/usr/bin/env python3
"""
Parser OTIMIZADO para Tischendorf NT Critical Apparatus.
Importa em lotes por livro para evitar uso excessivo de memória.
"""

import os
import re
import mysql.connector
from bs4 import BeautifulSoup
from pathlib import Path
import urllib.parse
import sys

# Configuração do banco de dados
def get_db_config():
    database_url = os.getenv('DATABASE_URL')
    if not database_url:
        raise ValueError("DATABASE_URL não encontrado")
    
    parsed = urllib.parse.urlparse(database_url)
    
    config = {
        'host': parsed.hostname,
        'port': parsed.port or 4000,
        'user': parsed.username,
        'password': parsed.password,
        'database': parsed.path.lstrip('/'),
    }
    
    if 'ssl' in parsed.query:
        config['ssl_ca'] = '/etc/ssl/certs/ca-certificates.crt'
        config['ssl_verify_cert'] = True
        config['ssl_verify_identity'] = True
    
    return config

DB_CONFIG = get_db_config()

# Mapeamento de abreviações
BOOK_MAP = {
    'Mat': 'Matthew', 'Mar': 'Mark', 'Luk': 'Luke', 'Joh': 'John',
    'Act': 'Acts', 'Rom': 'Romans',
    '1Co': '1 Corinthians', '2Co': '2 Corinthians',
    'Gal': 'Galatians', 'Eph': 'Ephesians', 'Phi': 'Philippians', 'Col': 'Colossians',
    '1Th': '1 Thessalonians', '2Th': '2 Thessalonians',
    '1Ti': '1 Timothy', '2Ti': '2 Timothy', 'Tit': 'Titus', 'Phm': 'Philemon',
    'Heb': 'Hebrews', 'Jam': 'James',
    '1Pe': '1 Peter', '2Pe': '2 Peter',
    '1Jo': '1 John', '2Jo': '2 John', '3Jo': '3 John',
    'Jud': 'Jude', 'Rev': 'Revelation'
}

def parse_verse_reference(ref_text):
    match = re.match(r'(\w+)\s+(\d+):(\d+)', ref_text)
    if match:
        book_abbr = match.group(1)
        chapter = int(match.group(2))
        verse = int(match.group(3))
        book_name = BOOK_MAP.get(book_abbr, book_abbr)
        return book_name, chapter, verse
    return None, None, None

def clean_greek_text(text):
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def extract_verse_entries(html_content, book_abbr):
    soup = BeautifulSoup(html_content, 'html.parser')
    entries = []
    verse_refs = soup.find_all('span', class_='scripRefInHdr_in')
    
    for verse_ref in verse_refs:
        ref_text = verse_ref.get_text().strip()
        book_name, chapter, verse = parse_verse_reference(ref_text)
        
        if not book_name or not chapter or not verse:
            continue
        
        table = verse_ref.find_parent('table')
        if not table:
            continue
        
        greek_hdr = table.find('span', class_='greek_hdr_in')
        greek_text = clean_greek_text(greek_hdr.get_text()) if greek_hdr else ""
        
        apparatus_parts = []
        next_elem = table.find_next_sibling()
        
        while next_elem and next_elem.name != 'table':
            if next_elem.name == 'p':
                text = next_elem.get_text().strip()
                if text and text != ' ':
                    apparatus_parts.append(str(next_elem))
            next_elem = next_elem.find_next_sibling()
        
        if not apparatus_parts:
            continue
        
        apparatus_text = '\n'.join(apparatus_parts)
        
        entries.append({
            'book': book_name,
            'chapter': chapter,
            'verse': verse,
            'greek_text': greek_text,
            'apparatus': apparatus_text
        })
    
    return entries

def format_apparatus_html(entry):
    html_parts = []
    html_parts.append('<div class="tischendorf-apparatus" style="font-family: serif; line-height: 1.6;">')
    html_parts.append(f'<div style="font-weight: bold; font-size: 1.1em; margin-bottom: 10px; color: #333;">')
    html_parts.append(f'{entry["book"]} {entry["chapter"]}:{entry["verse"]}')
    html_parts.append('</div>')
    
    if entry['greek_text']:
        html_parts.append('<div style="margin: 10px 0; padding: 10px; background: #f9f9f9; border-left: 3px solid #0066cc;">')
        html_parts.append(f'<div style="font-family: \'Times New Roman\', serif; font-size: 1.1em; color: #333;">')
        html_parts.append(entry['greek_text'])
        html_parts.append('</div></div>')
    
    html_parts.append('<div style="margin-top: 15px; padding: 10px; background: #f0f8ff; border-top: 2px solid #0066cc;">')
    html_parts.append('<div style="font-weight: bold; margin-bottom: 8px;">Critical Apparatus:</div>')
    html_parts.append('<div style="font-size: 0.95em; line-height: 1.5;">')
    html_parts.append(entry['apparatus'])
    html_parts.append('</div></div></div>')
    
    return '\n'.join(html_parts)

def parse_chapter_file(file_path, book_abbr):
    with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    
    entries = extract_verse_entries(content, book_abbr)
    
    formatted_entries = []
    for entry in entries:
        formatted_html = format_apparatus_html(entry)
        formatted_entries.append({
            'book': entry['book'],
            'chapter': entry['chapter'],
            'verse': entry['verse'],
            'html': formatted_html
        })
    
    return formatted_entries

def import_book_to_database(entries, book_name):
    """Importa um livro completo para o banco"""
    if not entries:
        return 0
    
    conn = mysql.connector.connect(**DB_CONFIG)
    cursor = conn.cursor()
    
    insert_query = """
    INSERT INTO critical_apparatus 
    (apparatus_type, book, chapter, verse, commentary)
    VALUES (%s, %s, %s, %s, %s)
    """
    
    imported_count = 0
    
    for entry in entries:
        try:
            cursor.execute(insert_query, (
                'Tischendorf',
                entry['book'],
                entry['chapter'],
                entry['verse'],
                entry['html']
            ))
            imported_count += 1
        except mysql.connector.Error as err:
            print(f"  ⚠️  Erro: {entry['book']} {entry['chapter']}:{entry['verse']}: {err}", flush=True)
    
    conn.commit()
    cursor.close()
    conn.close()
    
    return imported_count

def main():
    sys.stdout.flush()
    
    base_dir = Path('/home/ubuntu/aparatos_criticos/tischendorf')
    
    if not base_dir.exists():
        print(f"❌ Diretório não encontrado: {base_dir}", flush=True)
        return
    
    print("🚀 Iniciando importação OTIMIZADA do Tischendorf NT Critical Apparatus...", flush=True)
    print("📊 Estratégia: Importação em lotes por livro\n", flush=True)
    
    total_imported = 0
    total_books = 0
    
    book_dirs = [d for d in sorted(base_dir.iterdir()) 
                 if d.is_dir() and not d.name.startswith('.') and not d.name.startswith('$')]
    
    for book_dir in book_dirs:
        book_abbr = book_dir.name
        if book_abbr not in BOOK_MAP:
            continue
        
        book_name = BOOK_MAP[book_abbr]
        print(f"\n📖 {book_name}...", flush=True)
        
        chapter_files = sorted(book_dir.glob('ch*.html'))
        book_entries = []
        
        for chapter_file in chapter_files:
            entries = parse_chapter_file(chapter_file, book_abbr)
            book_entries.extend(entries)
        
        print(f"  📝 {len(book_entries)} entradas extraídas", flush=True)
        
        if book_entries:
            imported = import_book_to_database(book_entries, book_name)
            print(f"  ✅ {imported} entradas importadas", flush=True)
            total_imported += imported
            total_books += 1
        
        # Liberar memória
        book_entries.clear()
    
    print(f"\n{'='*60}", flush=True)
    print(f"✅ Importação concluída!", flush=True)
    print(f"📊 Total: {total_imported} entradas em {total_books} livros", flush=True)
    print(f"{'='*60}", flush=True)

if __name__ == '__main__':
    main()
