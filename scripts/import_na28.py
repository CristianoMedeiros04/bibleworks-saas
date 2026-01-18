#!/usr/bin/env python3
"""
Parser para importar NA28 Critical Apparatus para o banco de dados MySQL.

Estrutura do NA28:
- Cada versículo pode ter múltiplas unidades variantes (variant units)
- Cada unidade variante tem múltiplas leituras (readings) com manuscritos
- Formato técnico com símbolos e abreviações de manuscritos
"""

import os
import re
import mysql.connector
from bs4 import BeautifulSoup
from pathlib import Path
import html

# Configuração do banco de dados - usar DATABASE_URL diretamente
import urllib.parse

def get_db_config():
    """Extrai configuração do DATABASE_URL"""
    database_url = os.getenv('DATABASE_URL')
    if not database_url:
        raise ValueError("DATABASE_URL não encontrado")
    
    # Parse URL: mysql://user:password@host:port/database?ssl=...
    parsed = urllib.parse.urlparse(database_url)
    
    config = {
        'host': parsed.hostname,
        'port': parsed.port or 4000,
        'user': parsed.username,
        'password': parsed.password,
        'database': parsed.path.lstrip('/'),
    }
    
    # Adicionar SSL se presente nos query params
    if 'ssl' in parsed.query:
        config['ssl_ca'] = '/etc/ssl/certs/ca-certificates.crt'
        config['ssl_verify_cert'] = True
        config['ssl_verify_identity'] = True
    
    return config

DB_CONFIG = get_db_config()

# Mapeamento de códigos de livros
BOOK_MAPPING = {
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

def clean_html(html_content):
    """Remove tags HTML mas preserva estrutura básica"""
    if not html_content:
        return ""
    
    # Converter entidades HTML
    html_content = html.unescape(html_content)
    
    # Preservar quebras de linha e parágrafos
    html_content = html_content.replace('</p>', '\n').replace('<br>', '\n').replace('<br/>', '\n')
    
    # Remover tags mas manter conteúdo
    soup = BeautifulSoup(html_content, 'html.parser')
    text = soup.get_text()
    
    # Limpar espaços extras
    text = re.sub(r'\n\s*\n', '\n\n', text)
    text = re.sub(r' +', ' ', text)
    
    return text.strip()

def normalize_book_name(book_name):
    """Normaliza nomes de livros com numerais romanos para formato padrão"""
    # Converter numerais romanos para arábicos
    roman_to_arabic = {
        'I ': '1 ',
        'II ': '2 ',
        'III ': '3 '
    }
    
    for roman, arabic in roman_to_arabic.items():
        if book_name.startswith(roman):
            return book_name.replace(roman, arabic, 1)
    
    return book_name

def extract_verse_reference(verse_div):
    """Extrai referência do versículo (livro, capítulo, versículo)"""
    verse_id_span = verse_div.find('span', class_='verseid')
    if not verse_id_span:
        return None, None, None
    
    verse_text = verse_id_span.get_text().strip()
    # Formato: "Matthew 1:6" ou "I Corinthians 1:1"
    # Capturar nome do livro (pode ter espaços e numerais romanos) + capítulo:versículo
    match = re.match(r'([IVX]*\s*[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s+(\d+):(\d+)', verse_text)
    if match:
        book_name = match.group(1).strip()
        # Normalizar numerais romanos
        book_name = normalize_book_name(book_name)
        chapter = int(match.group(2))
        verse = int(match.group(3))
        return book_name, chapter, verse
    
    return None, None, None

def extract_variant_units(verse_div):
    """Extrai todas as unidades variantes de um versículo"""
    variant_units = []
    
    # Encontrar todas as unidades variantes
    vu_divs = verse_div.find_all('div', class_='vu')
    
    for vu_div in vu_divs:
        # Extrair cabeçalho da unidade variante
        vu_header = vu_div.find('div', class_='vuhdr')
        if not vu_header:
            continue
        
        # Tipo de variante (add, omit, etc)
        vu_desc_span = vu_header.find('span', class_='vudesc')
        variant_type = vu_desc_span.get_text().strip() if vu_desc_span else ""
        
        # Texto do versículo com marcação
        verse_text_div = vu_div.find('div', class_='versetext')
        verse_text = verse_text_div.get_text(separator=' ').strip() if verse_text_div else ""
        
        # Extrair todas as leituras (readings)
        readings = []
        rdg_divs = vu_div.find_all('div', class_='rdg')
        
        for rdg_div in rdg_divs:
            # Tipo de leitura
            rdg_type_span = rdg_div.find('span', class_='rdgtype')
            reading_type = rdg_type_span.get_text().strip() if rdg_type_span else ""
            
            # Texto da leitura
            rdg_txt_span = rdg_div.find('span', class_='rdgtxt')
            reading_text = rdg_txt_span.get_text().strip() if rdg_txt_span else ""
            
            # Testemunhas (manuscritos)
            wits_span = rdg_div.find('span', class_='wits')
            witnesses = wits_span.get_text(separator=' ').strip() if wits_span else ""
            
            readings.append({
                'type': reading_type,
                'text': reading_text,
                'witnesses': witnesses
            })
        
        variant_units.append({
            'variant_type': variant_type,
            'verse_text': verse_text,
            'readings': readings
        })
    
    return variant_units

def format_apparatus_html(book_name, chapter, verse, variant_units):
    """Formata as unidades variantes em HTML estruturado"""
    html_parts = []
    
    html_parts.append(f'<div class="na28-apparatus">')
    html_parts.append(f'<h3>{book_name} {chapter}:{verse}</h3>')
    
    for i, vu in enumerate(variant_units, 1):
        html_parts.append(f'<div class="variant-unit">')
        html_parts.append(f'<h4>Variant Unit #{i}: {vu["variant_type"]}</h4>')
        
        if vu['verse_text']:
            html_parts.append(f'<p class="verse-text">{vu["verse_text"]}</p>')
        
        html_parts.append('<div class="readings">')
        for j, reading in enumerate(vu['readings'], 1):
            html_parts.append(f'<div class="reading">')
            html_parts.append(f'<span class="reading-type">{reading["type"]}</span>')
            if reading['text']:
                html_parts.append(f'<span class="reading-text">{reading["text"]}</span>')
            if reading['witnesses']:
                html_parts.append(f'<div class="witnesses">{reading["witnesses"]}</div>')
            html_parts.append('</div>')
        html_parts.append('</div>')
        
        html_parts.append('</div>')
    
    html_parts.append('</div>')
    
    return '\n'.join(html_parts)

def parse_html_file(file_path):
    """Parse um arquivo HTML do NA28"""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    soup = BeautifulSoup(content, 'html.parser')
    
    # Encontrar todas as divs de versículos
    verse_divs = soup.find_all('div', class_='verse')
    
    entries = []
    
    for verse_div in verse_divs:
        book_name, chapter, verse = extract_verse_reference(verse_div)
        
        if not book_name or not chapter or not verse:
            continue
        
        # Extrair unidades variantes
        variant_units = extract_variant_units(verse_div)
        
        if not variant_units:
            continue
        
        # Formatar HTML estruturado
        formatted_html = format_apparatus_html(book_name, chapter, verse, variant_units)
        
        entries.append({
            'book': book_name,
            'chapter': chapter,
            'verse': verse,
            'html': formatted_html,
            'variant_count': len(variant_units)
        })
    
    return entries

def import_to_database(entries):
    """Importa entradas para o banco de dados"""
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
                'NA28',
                entry['book'],
                entry['chapter'],
                entry['verse'],
                entry['html']  # HTML completo vai para commentary
            ))
            imported_count += 1
        except mysql.connector.Error as err:
            print(f"Erro ao importar {entry['book']} {entry['chapter']}:{entry['verse']}: {err}")
    
    conn.commit()
    cursor.close()
    conn.close()
    
    return imported_count

def main():
    """Função principal"""
    base_dir = Path('/home/ubuntu/aparatos_criticos/na28/app')
    
    if not base_dir.exists():
        print(f"Diretório não encontrado: {base_dir}")
        return
    
    print("Iniciando importação do NA28 Critical Apparatus...")
    
    all_entries = []
    
    # Processar todos os arquivos HTML
    html_files = sorted(base_dir.glob('*.html'))
    
    for html_file in html_files:
        print(f"Processando {html_file.name}...")
        entries = parse_html_file(html_file)
        all_entries.extend(entries)
        print(f"  - {len(entries)} entradas extraídas")
    
    print(f"\nTotal de entradas extraídas: {len(all_entries)}")
    
    # Importar para o banco de dados
    print("\nImportando para o banco de dados...")
    imported_count = import_to_database(all_entries)
    
    print(f"\n✅ Importação concluída!")
    print(f"Total de entradas importadas: {imported_count}")
    
    # Estatísticas
    books = set(e['book'] for e in all_entries)
    print(f"Livros cobertos: {len(books)}")
    print(f"Livros: {', '.join(sorted(books))}")

if __name__ == '__main__':
    main()
