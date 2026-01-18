#!/usr/bin/env python3
"""
Importa Adam Clarke's Commentary (formato SWORD zCom) para o banco de dados
"""

import sqlite3
import struct
import zlib
from pathlib import Path
import re

# Mapeamento de livros SWORD para códigos do banco
BOOK_MAPPING = {
    'Gen': 'Gen', 'Exod': 'Exod', 'Lev': 'Lev', 'Num': 'Num', 'Deut': 'Deut',
    'Josh': 'Josh', 'Judg': 'Judg', 'Ruth': 'Ruth', '1Sam': '1Sam', '2Sam': '2Sam',
    '1Kgs': '1Kgs', '2Kgs': '2Kgs', '1Chr': '1Chr', '2Chr': '2Chr',
    'Ezra': 'Ezra', 'Neh': 'Neh', 'Esth': 'Esth', 'Job': 'Job',
    'Ps': 'Ps', 'Prov': 'Prov', 'Eccl': 'Eccl', 'Song': 'Song',
    'Isa': 'Isa', 'Jer': 'Jer', 'Lam': 'Lam', 'Ezek': 'Ezek', 'Dan': 'Dan',
    'Hos': 'Hos', 'Joel': 'Joel', 'Amos': 'Amos', 'Obad': 'Obad', 'Jonah': 'Jonah',
    'Mic': 'Mic', 'Nah': 'Nah', 'Hab': 'Hab', 'Zeph': 'Zeph', 'Hag': 'Hag',
    'Zech': 'Zech', 'Mal': 'Mal',
    'Matt': 'Matt', 'Mark': 'Mark', 'Luke': 'Luke', 'John': 'John',
    'Acts': 'Acts', 'Rom': 'Rom', '1Cor': '1Cor', '2Cor': '2Cor',
    'Gal': 'Gal', 'Eph': 'Eph', 'Phil': 'Phil', 'Col': 'Col',
    '1Thess': '1Thess', '2Thess': '2Thess', '1Tim': '1Tim', '2Tim': '2Tim',
    'Titus': 'Titus', 'Phlm': 'Phlm', 'Heb': 'Heb', 'Jas': 'Jas',
    '1Pet': '1Pet', '2Pet': '2Pet', '1John': '1John', '2John': '2John', '3John': '3John',
    'Jude': 'Jude', 'Rev': 'Rev'
}

def create_commentaries_table(cursor):
    """Cria tabela de comentários se não existir"""
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS commentaries (
            commentary_id INTEGER PRIMARY KEY AUTOINCREMENT,
            commentary_code TEXT NOT NULL,
            commentary_name TEXT NOT NULL,
            author TEXT,
            description TEXT,
            language TEXT DEFAULT 'en',
            total_entries INTEGER DEFAULT 0
        )
    """)
    
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS commentary_entries (
            entry_id INTEGER PRIMARY KEY AUTOINCREMENT,
            commentary_id INTEGER NOT NULL,
            verse_id INTEGER NOT NULL,
            book_code TEXT NOT NULL,
            chapter INTEGER NOT NULL,
            verse INTEGER NOT NULL,
            content TEXT NOT NULL,
            FOREIGN KEY (commentary_id) REFERENCES commentaries(commentary_id),
            FOREIGN KEY (verse_id) REFERENCES verses(verse_id)
        )
    """)
    
    cursor.execute("""
        CREATE INDEX IF NOT EXISTS idx_commentary_verse 
        ON commentary_entries(commentary_id, verse_id)
    """)
    
    cursor.execute("""
        CREATE INDEX IF NOT EXISTS idx_commentary_reference 
        ON commentary_entries(commentary_id, book_code, chapter, verse)
    """)

def parse_sword_bzv_index(bzv_path):
    """Parse do índice .bzv (formato SWORD zCom)"""
    entries = []
    
    with open(bzv_path, 'rb') as f:
        while True:
            # Ler 12 bytes por entrada (offset: 4 bytes, size: 4 bytes, uncompressed_size: 4 bytes)
            data = f.read(12)
            if len(data) < 12:
                break
            
            offset, size, uncompressed_size = struct.unpack('<III', data)
            entries.append({
                'offset': offset,
                'size': size,
                'uncompressed_size': uncompressed_size
            })
    
    return entries

def parse_sword_bzs_data(bzs_path, bzv_entries):
    """Parse dos dados comprimidos .bzs"""
    with open(bzs_path, 'rb') as f:
        for entry in bzv_entries:
            f.seek(entry['offset'])
            compressed_data = f.read(entry['size'])
            
            if entry['size'] > 0:
                try:
                    decompressed = zlib.decompress(compressed_data)
                    entry['content'] = decompressed.decode('utf-8', errors='ignore')
                except Exception as e:
                    print(f"⚠️  Erro ao descomprimir: {e}")
                    entry['content'] = ''
            else:
                entry['content'] = ''
    
    return bzv_entries

def parse_sword_bzz_keys(bzz_path):
    """Parse das chaves (referências bíblicas) .bzz"""
    keys = []
    
    with open(bzz_path, 'rb') as f:
        while True:
            # Ler 6 bytes por chave (book: 1 byte, chapter: 1 byte, verse: 1 byte, suffix: 1 byte, index: 2 bytes)
            data = f.read(6)
            if len(data) < 6:
                break
            
            book_num, chapter, verse, suffix, index = struct.unpack('<BBBBH', data)
            
            # Converter número do livro para código
            book_code = get_book_code_from_number(book_num)
            
            keys.append({
                'book_code': book_code,
                'chapter': chapter,
                'verse': verse,
                'index': index
            })
    
    return keys

def get_book_code_from_number(book_num):
    """Converte número SWORD para código de livro"""
    # Lista de livros na ordem SWORD (1-66)
    books = [
        'Gen', 'Exod', 'Lev', 'Num', 'Deut', 'Josh', 'Judg', 'Ruth', '1Sam', '2Sam',
        '1Kgs', '2Kgs', '1Chr', '2Chr', 'Ezra', 'Neh', 'Esth', 'Job', 'Ps', 'Prov',
        'Eccl', 'Song', 'Isa', 'Jer', 'Lam', 'Ezek', 'Dan', 'Hos', 'Joel', 'Amos',
        'Obad', 'Jonah', 'Mic', 'Nah', 'Hab', 'Zeph', 'Hag', 'Zech', 'Mal',
        'Matt', 'Mark', 'Luke', 'John', 'Acts', 'Rom', '1Cor', '2Cor', 'Gal', 'Eph',
        'Phil', 'Col', '1Thess', '2Thess', '1Tim', '2Tim', 'Titus', 'Phlm', 'Heb',
        'Jas', '1Pet', '2Pet', '1John', '2John', '3John', 'Jude', 'Rev'
    ]
    
    if 1 <= book_num <= len(books):
        return books[book_num - 1]
    return 'Unknown'

def strip_osis_tags(text):
    """Remove tags OSIS do texto"""
    # Remove tags XML
    text = re.sub(r'<[^>]+>', '', text)
    # Remove entidades HTML
    text = text.replace('&lt;', '<').replace('&gt;', '>').replace('&amp;', '&')
    text = text.replace('&quot;', '"').replace('&apos;', "'")
    return text.strip()

def get_verse_id(cursor, book_code, chapter, verse):
    """Busca verse_id no banco de dados"""
    cursor.execute("""
        SELECT verse_id FROM verses
        WHERE book_code = ? AND chapter = ? AND verse = ?
    """, (book_code, chapter, verse))
    
    result = cursor.fetchone()
    return result[0] if result else None

def import_clarke_commentary(db_path, sword_module_path):
    """Importa Clarke's Commentary para o banco de dados"""
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Criar tabelas
    print("📋 Criando tabelas...")
    create_commentaries_table(cursor)
    
    # Inserir metadados do Clarke
    cursor.execute("""
        INSERT INTO commentaries (commentary_code, commentary_name, author, description, language)
        VALUES (?, ?, ?, ?, ?)
    """, (
        'clarke',
        "Adam Clarke's Commentary",
        'Adam Clarke',
        "Adam Clarke's Commentary and critical notes on the Bible (1760-1832). 40 years of work covering the entire Bible.",
        'en'
    ))
    
    commentary_id = cursor.lastrowid
    print(f"✅ Comentário registrado: ID {commentary_id}")
    
    # Processar AT e NT
    for testament in ['ot', 'nt']:
        print(f"\n📖 Processando {testament.upper()}...")
        
        bzs_path = sword_module_path / f'{testament}.bzs'
        bzv_path = sword_module_path / f'{testament}.bzv'
        bzz_path = sword_module_path / f'{testament}.bzz'
        
        if not all([bzs_path.exists(), bzv_path.exists(), bzz_path.exists()]):
            print(f"⚠️  Arquivos não encontrados para {testament}")
            continue
        
        # Parse índice e dados
        print(f"  📥 Lendo índice {bzv_path.name}...")
        bzv_entries = parse_sword_bzv_index(bzv_path)
        print(f"  ✅ {len(bzv_entries)} entradas encontradas")
        
        print(f"  📥 Descomprimindo dados {bzs_path.name}...")
        bzv_entries = parse_sword_bzs_data(bzs_path, bzv_entries)
        
        print(f"  📥 Lendo chaves {bzz_path.name}...")
        keys = parse_sword_bzz_keys(bzz_path)
        print(f"  ✅ {len(keys)} chaves encontradas")
        
        # Importar entradas
        imported = 0
        skipped = 0
        
        for key in keys:
            if key['index'] >= len(bzv_entries):
                skipped += 1
                continue
            
            entry = bzv_entries[key['index']]
            content = strip_osis_tags(entry.get('content', ''))
            
            if not content:
                skipped += 1
                continue
            
            # Buscar verse_id
            verse_id = get_verse_id(cursor, key['book_code'], key['chapter'], key['verse'])
            
            if not verse_id:
                skipped += 1
                continue
            
            # Inserir comentário
            cursor.execute("""
                INSERT INTO commentary_entries 
                (commentary_id, verse_id, book_code, chapter, verse, content)
                VALUES (?, ?, ?, ?, ?, ?)
            """, (
                commentary_id,
                verse_id,
                key['book_code'],
                key['chapter'],
                key['verse'],
                content
            ))
            
            imported += 1
            
            if imported % 1000 == 0:
                print(f"  ⏳ {imported} comentários importados...")
                conn.commit()
        
        print(f"  ✅ {testament.upper()}: {imported} importados, {skipped} ignorados")
        conn.commit()
    
    # Atualizar total de entradas
    cursor.execute("""
        UPDATE commentaries 
        SET total_entries = (
            SELECT COUNT(*) FROM commentary_entries WHERE commentary_id = ?
        )
        WHERE commentary_id = ?
    """, (commentary_id, commentary_id))
    
    conn.commit()
    conn.close()
    
    print(f"\n🎉 Importação concluída!")

if __name__ == '__main__':
    import_clarke_commentary(
        '/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db',
        Path('/home/ubuntu/upload/Comentários_Versículo_a_Versículo/modules/comments/zcom/clarke')
    )
