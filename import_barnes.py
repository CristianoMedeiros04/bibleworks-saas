#!/usr/bin/env python3
"""
Importa Barnes' Notes on the Bible do formato IMP para o banco de dados
"""

import sqlite3
import re

# Mapeamento de livros (Barnes IMP → Banco de dados)
BOOK_MAPPING = {
    # Novo Testamento (Barnes só tem NT)
    'Matthew': 'Mat', 'Mark': 'Mar', 'Luke': 'Luk', 'John': 'Joh',
    'Acts': 'Act', 'Romans': 'Rom', 'I Corinthians': '1Co', 'II Corinthians': '2Co',
    'Galatians': 'Gal', 'Ephesians': 'Eph', 'Philippians': 'Phi', 'Colossians': 'Col',
    'I Thessalonians': '1Th', 'II Thessalonians': '2Th', 'I Timothy': '1Ti', 'II Timothy': '2Ti',
    'Titus': 'Tit', 'Philemon': 'Phm', 'Hebrews': 'Heb', 'James': 'Jam',
    'I Peter': '1Pe', 'II Peter': '2Pe', 'I John': '1Jo', 'II John': '2Jo', 'III John': '3Jo',
    'Jude': 'Jud', 'Revelation of John': 'Rev', 'Revelation': 'Rev'
}

def strip_markup(text):
    """Remove markup OSIS/HTML preservando quebras de linha"""
    if not text:
        return ''
    
    # Remove tags XML/HTML
    text = re.sub(r'<[^>]+>', '', text)
    # Remove entidades HTML
    text = text.replace('&lt;', '<').replace('&gt;', '>').replace('&amp;', '&')
    text = text.replace('&quot;', '"').replace('&apos;', "'").replace('&nbsp;', ' ')
    # Remove espaços múltiplos MAS preserva quebras de linha
    text = re.sub(r'[ \t]+', ' ', text)  # Remove espaços/tabs múltiplos
    text = re.sub(r'\n{3,}', '\n\n', text)  # Máximo 2 quebras consecutivas
    return text.strip()

def parse_reference(ref_line):
    """Parse referência bíblica: Matthew 1:1"""
    match = re.match(r'\$\$\$(.+?)\s+(\d+):(\d+)', ref_line)
    if match:
        book_name = match.group(1).strip()
        chapter = int(match.group(2))
        verse = int(match.group(3))
        book_code = BOOK_MAPPING.get(book_name)
        if book_code:
            return book_code, chapter, verse
    return None, None, None

def get_verse_id(cursor, book_code, chapter, verse):
    """Busca verse_id no banco"""
    query = """
        SELECT v.verse_id
        FROM verses v
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE b.book_code = ? AND c.chapter_number = ? AND v.verse_number = ?
    """
    result = cursor.execute(query, (book_code, chapter, verse)).fetchone()
    return result[0] if result else None

def import_commentary(imp_file, db_path):
    """Importa comentário do arquivo IMP"""
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Registrar comentário
    cursor.execute("""
        INSERT INTO commentaries (commentary_code, commentary_name, author, language, total_entries)
        VALUES (?, ?, ?, ?, ?)
    """, ('barnes', "Barnes' Notes on the Bible", 'Albert Barnes', 'en', 0))
    commentary_id = cursor.lastrowid
    print(f"✅ Comentário registrado: ID {commentary_id}")
    
    # Processar arquivo IMP
    print(f"📖 Processando {imp_file}...")
    
    with open(imp_file, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    
    # Dividir por versículos
    entries = re.split(r'\n\$\$\$', content)
    
    imported = 0
    skipped = 0
    
    for entry in entries:
        if not entry.strip():
            continue
            
        lines = entry.strip().split('\n', 1)
        if len(lines) < 2:
            continue
            
        ref_line = lines[0]
        text = lines[1] if len(lines) > 1 else ''
        
        # Parse referência
        book_code, chapter, verse = parse_reference('$$$' + ref_line)
        
        if not book_code:
            skipped += 1
            continue
        
        # Buscar verse_id
        verse_id = get_verse_id(cursor, book_code, chapter, verse)
        
        if not verse_id:
            skipped += 1
            continue
        
        # Limpar texto
        clean_text = strip_markup(text)
        
        if not clean_text:
            skipped += 1
            continue
        
        # Inserir comentário
        cursor.execute("""
            INSERT INTO commentary_entries 
            (commentary_id, verse_id, book_code, chapter, verse, content)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (commentary_id, verse_id, book_code, chapter, verse, clean_text))
        
        imported += 1
        
        if imported % 500 == 0:
            print(f"  ⏳ {imported} comentários importados...")
            conn.commit()
    
    # Atualizar total
    cursor.execute("""
        UPDATE commentaries 
        SET total_entries = ? 
        WHERE commentary_id = ?
    """, (imported, commentary_id))
    
    conn.commit()
    conn.close()
    
    print(f"🎉 Importação concluída!")
    print(f"   📊 {imported} comentários importados, {skipped} ignorados")

if __name__ == '__main__':
    import_commentary(
        '/home/ubuntu/upload/Comentários_Versículo_a_Versículo/barnes.imp',
        '/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db'
    )
