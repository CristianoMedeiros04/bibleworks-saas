#!/usr/bin/env python3
"""
Importa Adam Clarke's Commentary usando PySword
"""

import sqlite3
from pysword.modules import SwordModules
from pysword.bible import get_structure
import re

# Mapeamento de livros SWORD para códigos do banco
BOOK_MAPPING = {
    'Genesis': 'Gen', 'Exodus': 'Exod', 'Leviticus': 'Lev', 'Numbers': 'Num', 'Deuteronomy': 'Deut',
    'Joshua': 'Josh', 'Judges': 'Judg', 'Ruth': 'Ruth', 'I Samuel': '1Sam', 'II Samuel': '2Sam',
    'I Kings': '1Kgs', 'II Kings': '2Kgs', 'I Chronicles': '1Chr', 'II Chronicles': '2Chr',
    'Ezra': 'Ezra', 'Nehemiah': 'Neh', 'Esther': 'Esth', 'Job': 'Job',
    'Psalms': 'Ps', 'Proverbs': 'Prov', 'Ecclesiastes': 'Eccl', 'Song of Solomon': 'Song',
    'Isaiah': 'Isa', 'Jeremiah': 'Jer', 'Lamentations': 'Lam', 'Ezekiel': 'Ezek', 'Daniel': 'Dan',
    'Hosea': 'Hos', 'Joel': 'Joel', 'Amos': 'Amos', 'Obadiah': 'Obad', 'Jonah': 'Jonah',
    'Micah': 'Mic', 'Nahum': 'Nah', 'Habakkuk': 'Hab', 'Zephaniah': 'Zeph', 'Haggai': 'Hag',
    'Zechariah': 'Zech', 'Malachi': 'Mal',
    'Matthew': 'Matt', 'Mark': 'Mark', 'Luke': 'Luke', 'John': 'John',
    'Acts': 'Acts', 'Romans': 'Rom', 'I Corinthians': '1Cor', 'II Corinthians': '2Cor',
    'Galatians': 'Gal', 'Ephesians': 'Eph', 'Philippians': 'Phil', 'Colossians': 'Col',
    'I Thessalonians': '1Thess', 'II Thessalonians': '2Thess', 'I Timothy': '1Tim', 'II Timothy': '2Tim',
    'Titus': 'Titus', 'Philemon': 'Phlm', 'Hebrews': 'Heb', 'James': 'Jas',
    'I Peter': '1Pet', 'II Peter': '2Pet', 'I John': '1John', 'II John': '2John', 'III John': '3John',
    'Jude': 'Jude', 'Revelation of John': 'Rev'
}

def create_commentaries_table(cursor):
    """Cria tabela de comentários se não existir"""
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS commentaries (
            commentary_id INTEGER PRIMARY KEY AUTOINCREMENT,
            commentary_code TEXT NOT NULL UNIQUE,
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

def strip_markup(text):
    """Remove markup OSIS/HTML do texto"""
    if not text:
        return ''
    
    # Remove tags XML/HTML
    text = re.sub(r'<[^>]+>', '', text)
    # Remove entidades HTML
    text = text.replace('&lt;', '<').replace('&gt;', '>').replace('&amp;', '&')
    text = text.replace('&quot;', '"').replace('&apos;', "'")
    text = text.replace('&nbsp;', ' ')
    # Remove espaços múltiplos
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def get_verse_id(cursor, book_code, chapter, verse):
    """Busca verse_id no banco de dados"""
    cursor.execute("""
        SELECT verse_id FROM verses
        WHERE book_code = ? AND chapter = ? AND verse = ?
    """, (book_code, chapter, verse))
    
    result = cursor.fetchone()
    return result[0] if result else None

def import_clarke_commentary(db_path, sword_path):
    """Importa Clarke's Commentary para o banco de dados"""
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Criar tabelas
    print("📋 Criando tabelas...")
    create_commentaries_table(cursor)
    
    # Verificar se já existe
    cursor.execute("SELECT commentary_id FROM commentaries WHERE commentary_code = 'clarke'")
    existing = cursor.fetchone()
    
    if existing:
        print(f"⚠️  Clarke já existe (ID {existing[0]}). Removendo...")
        cursor.execute("DELETE FROM commentary_entries WHERE commentary_id = ?", (existing[0],))
        cursor.execute("DELETE FROM commentaries WHERE commentary_id = ?", (existing[0],))
        conn.commit()
    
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
    
    # Carregar módulo SWORD
    print(f"\n📖 Carregando módulo SWORD de {sword_path}...")
    modules = SwordModules(sword_path)
    
    if 'Clarke' not in modules.parse_modules():
        print("❌ Módulo Clarke não encontrado!")
        return
    
    clarke = modules.get_bible_from_module('Clarke')
    print(f"✅ Módulo Clarke carregado")
    
    # Obter estrutura da Bíblia
    structure = get_structure()
    
    imported = 0
    skipped = 0
    
    print("\n📝 Importando comentários...")
    
    for testament_name, books in structure.items():
        print(f"\n📖 {testament_name}:")
        
        for book_name, chapters in books.items():
            book_code = BOOK_MAPPING.get(book_name)
            
            if not book_code:
                print(f"  ⚠️  Livro não mapeado: {book_name}")
                continue
            
            print(f"  📄 {book_name} ({book_code})...", end=' ', flush=True)
            
            book_imported = 0
            book_skipped = 0
            
            for chapter_num in range(1, chapters + 1):
                # Obter número de versículos no capítulo
                try:
                    # Tentar obter o último versículo válido
                    for verse_num in range(1, 200):  # Máximo de 200 versículos por capítulo
                        try:
                            content = clarke.get(books=[book_name], chapters=[chapter_num], verses=[verse_num])
                            
                            if not content:
                                break
                            
                            # Limpar markup
                            clean_content = strip_markup(content)
                            
                            if not clean_content or len(clean_content) < 10:
                                book_skipped += 1
                                continue
                            
                            # Buscar verse_id
                            verse_id = get_verse_id(cursor, book_code, chapter_num, verse_num)
                            
                            if not verse_id:
                                book_skipped += 1
                                continue
                            
                            # Inserir comentário
                            cursor.execute("""
                                INSERT INTO commentary_entries 
                                (commentary_id, verse_id, book_code, chapter, verse, content)
                                VALUES (?, ?, ?, ?, ?, ?)
                            """, (
                                commentary_id,
                                verse_id,
                                book_code,
                                chapter_num,
                                verse_num,
                                clean_content
                            ))
                            
                            book_imported += 1
                            imported += 1
                            
                            if imported % 500 == 0:
                                conn.commit()
                        
                        except Exception:
                            break
                
                except Exception as e:
                    print(f"Erro no capítulo {chapter_num}: {e}")
                    continue
            
            skipped += book_skipped
            print(f"{book_imported} importados, {book_skipped} ignorados")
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
    print(f"   📊 Total: {imported} comentários importados, {skipped} ignorados")

if __name__ == '__main__':
    import_clarke_commentary(
        '/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db',
        '/home/ubuntu/upload/Comentários_Versículo_a_Versículo'
    )
