#!/usr/bin/env python3
"""
Parser MELHORADO para importar NA28 Critical Apparatus com formatação organizada.

Extrai:
- Texto grego com variantes destacadas
- Cross-references
- Lesser parallels
- Major parallels/doublets
- Variantes com manuscritos
"""

import os
import re
import mysql.connector
from bs4 import BeautifulSoup
from pathlib import Path
import html
import urllib.parse

# Configuração do banco de dados
def get_db_config():
    """Extrai configuração do DATABASE_URL"""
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

def normalize_book_name(book_name):
    """Normaliza nomes de livros com numerais romanos"""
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
    """Extrai referência do versículo"""
    verse_id_span = verse_div.find('span', class_='verseid')
    if not verse_id_span:
        return None, None, None
    
    verse_text = verse_id_span.get_text().strip()
    match = re.match(r'([IVX]*\s*[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s+(\d+):(\d+)', verse_text)
    if match:
        book_name = match.group(1).strip()
        book_name = normalize_book_name(book_name)
        chapter = int(match.group(2))
        verse = int(match.group(3))
        return book_name, chapter, verse
    
    return None, None, None

def extract_greek_text(vu_div):
    """Extrai texto grego com marcações de variantes"""
    verse_text_div = vu_div.find('div', class_='versetext')
    if not verse_text_div:
        return ""
    
    # Clonar para não modificar original
    text_copy = BeautifulSoup(str(verse_text_div), 'html.parser')
    
    # Marcar variantes em azul
    for marked in text_copy.find_all('span', class_='versetextmarked'):
        # Encontrar o símbolo de variante
        sp_span = marked.find('span', class_='sp')
        if sp_span:
            symbol = sp_span.get_text()
            # Criar novo elemento span
            new_span = text_copy.new_tag('span', style='color: #0066cc; font-weight: bold;')
            new_span.string = symbol
            sp_span.replace_with(new_span)
    
    return str(text_copy)

def extract_cross_references(verse_div):
    """Extrai cross-references e parallels"""
    xrefs_div = verse_div.find('div', class_='xrefs')
    if not xrefs_div:
        return None
    
    result = {
        'cross_refs': [],
        'lesser_parallels': [],
        'major_parallels': []
    }
    
    # Cross references normais
    for xref_ent in xrefs_div.find_all('div', class_='xrefEnt'):
        # Verificar se é parallel
        mn_par = xref_ent.find('span', class_='xrefMnParText')
        mj_par = xref_ent.find('span', class_='xrefMjParText')
        
        if mn_par:
            # Lesser parallel
            text = xref_ent.get_text(separator=' ', strip=True)
            result['lesser_parallels'].append(text)
        elif mj_par:
            # Major parallel
            text = xref_ent.get_text(separator=' ', strip=True)
            result['major_parallels'].append(text)
        else:
            # Cross reference normal
            refs = []
            for link in xref_ent.find_all('a'):
                ref_text = link.get_text(strip=True)
                if ref_text:
                    refs.append(ref_text)
            if refs:
                result['cross_refs'].extend(refs)
    
    return result if (result['cross_refs'] or result['lesser_parallels'] or result['major_parallels']) else None

def extract_variant_units(verse_div):
    """Extrai unidades variantes"""
    variant_units = []
    
    vu_divs = verse_div.find_all('div', class_='vu')
    
    for vu_div in vu_divs:
        vu_header = vu_div.find('div', class_='vuhdr')
        if not vu_header:
            continue
        
        # Tipo de variante
        vu_desc_span = vu_header.find('span', class_='vudesc')
        variant_type = vu_desc_span.get_text().strip() if vu_desc_span else ""
        
        # Texto grego com marcações
        greek_text = extract_greek_text(vu_div)
        
        # Extrair leituras
        readings = []
        rdg_divs = vu_div.find_all('div', class_='rdg')
        
        for rdg_div in rdg_divs:
            rdg_type_span = rdg_div.find('span', class_='rdgtype')
            reading_type = rdg_type_span.get_text().strip() if rdg_type_span else ""
            
            rdg_txt_span = rdg_div.find('span', class_='rdgtxt')
            reading_text = rdg_txt_span.get_text().strip() if rdg_txt_span else ""
            
            wits_span = rdg_div.find('span', class_='wits')
            witnesses = wits_span.get_text(separator=' ', strip=True) if wits_span else ""
            
            readings.append({
                'type': reading_type,
                'text': reading_text,
                'witnesses': witnesses
            })
        
        variant_units.append({
            'variant_type': variant_type,
            'greek_text': greek_text,
            'readings': readings
        })
    
    return variant_units

def format_apparatus_html(book_name, chapter, verse, variant_units, cross_refs):
    """Formata aparato em HTML organizado estilo BibleWorks"""
    html_parts = []
    
    html_parts.append('<div class="na28-apparatus" style="font-family: serif; line-height: 1.6;">')
    
    # Cabeçalho
    html_parts.append(f'<div style="font-weight: bold; font-size: 1.1em; margin-bottom: 10px; color: #333;">')
    html_parts.append(f'{book_name} {chapter}:{verse}')
    html_parts.append('</div>')
    
    # Unidades variantes
    for i, vu in enumerate(variant_units, 1):
        html_parts.append('<div style="margin-bottom: 20px; padding: 10px; background: #f9f9f9; border-left: 3px solid #0066cc;">')
        
        # Tipo de variante
        if vu['variant_type']:
            html_parts.append(f'<div style="font-size: 0.9em; color: #666; margin-bottom: 5px;">')
            html_parts.append(f'<strong>Var. unit #{i}:</strong> {vu["variant_type"]}')
            html_parts.append('</div>')
        
        # Texto grego com marcações
        if vu['greek_text']:
            html_parts.append('<div style="margin: 10px 0; padding: 10px; background: white; font-family: \'Times New Roman\', serif; font-size: 1.1em;">')
            html_parts.append(vu['greek_text'])
            html_parts.append('</div>')
        
        # Leituras
        if vu['readings']:
            html_parts.append('<div style="margin-top: 10px;">')
            for j, reading in enumerate(vu['readings']):
                html_parts.append('<div style="margin: 8px 0; padding-left: 15px;">')
                
                # Tipo de leitura
                if reading['type']:
                    html_parts.append(f'<span style="font-style: italic; color: #666;">({reading["type"]})</span> ')
                
                # Texto da variante em azul
                if reading['text']:
                    html_parts.append(f'<span style="color: #0066cc; font-weight: bold; font-family: \'Times New Roman\', serif;">{reading["text"]}</span>')
                
                # Manuscritos
                if reading['witnesses']:
                    html_parts.append(f'<div style="margin-top: 3px; font-size: 0.9em; color: #444;">{reading["witnesses"]}</div>')
                
                html_parts.append('</div>')
            html_parts.append('</div>')
        
        html_parts.append('</div>')
    
    # Cross References
    if cross_refs:
        html_parts.append('<div style="margin-top: 15px; padding: 10px; background: #f0f8ff; border-top: 2px solid #0066cc;">')
        
        if cross_refs['cross_refs']:
            html_parts.append('<div style="margin-bottom: 8px;">')
            html_parts.append('<strong>Cross references:</strong><br>')
            html_parts.append('; '.join(cross_refs['cross_refs']))
            html_parts.append('</div>')
        
        if cross_refs['lesser_parallels']:
            for parallel in cross_refs['lesser_parallels']:
                html_parts.append(f'<div style="margin: 5px 0; font-size: 0.95em;">{parallel}</div>')
        
        if cross_refs['major_parallels']:
            for parallel in cross_refs['major_parallels']:
                html_parts.append(f'<div style="margin: 5px 0; font-size: 0.95em; font-weight: 500;">{parallel}</div>')
        
        html_parts.append('</div>')
    
    html_parts.append('</div>')
    
    return '\n'.join(html_parts)

def parse_html_file(file_path):
    """Parse arquivo HTML do NA28"""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    soup = BeautifulSoup(content, 'html.parser')
    verse_divs = soup.find_all('div', class_='verse')
    
    entries = []
    
    for verse_div in verse_divs:
        book_name, chapter, verse = extract_verse_reference(verse_div)
        
        if not book_name or not chapter or not verse:
            continue
        
        variant_units = extract_variant_units(verse_div)
        
        if not variant_units:
            continue
        
        cross_refs = extract_cross_references(verse_div)
        
        formatted_html = format_apparatus_html(book_name, chapter, verse, variant_units, cross_refs)
        
        entries.append({
            'book': book_name,
            'chapter': chapter,
            'verse': verse,
            'html': formatted_html,
            'variant_count': len(variant_units)
        })
    
    return entries

def import_to_database(entries):
    """Importa entradas para o banco"""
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
                entry['html']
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
    
    print("Iniciando importação MELHORADA do NA28 Critical Apparatus...")
    
    all_entries = []
    html_files = sorted(base_dir.glob('*.html'))
    
    for html_file in html_files:
        print(f"Processando {html_file.name}...")
        entries = parse_html_file(html_file)
        all_entries.extend(entries)
        print(f"  - {len(entries)} entradas extraídas")
    
    print(f"\nTotal de entradas extraídas: {len(all_entries)}")
    
    print("\nImportando para o banco de dados...")
    imported_count = import_to_database(all_entries)
    
    print(f"\n✅ Importação concluída!")
    print(f"Total de entradas importadas: {imported_count}")
    
    books = set(e['book'] for e in all_entries)
    print(f"Livros cobertos: {len(books)}")

if __name__ == '__main__':
    main()
