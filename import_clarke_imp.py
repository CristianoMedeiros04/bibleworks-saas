#!/usr/bin/env python3
"""
Importa Clarke's Commentary do formato IMP para o banco de dados
"""

import sqlite3
import re

# Mapeamento de livros (Clarke IMP → Banco de dados)
BOOK_MAPPING = {
    # Antigo Testamento
    'Genesis': 'Gen', 'Exodus': 'Exo', 'Leviticus': 'Lev', 'Numbers': 'Num', 'Deuteronomy': 'Deu',
    'Joshua': 'Jos', 'Judges': 'Jdg', 'Ruth': 'Rut', 'I Samuel': '1Sa', 'II Samuel': '2Sa',
    'I Kings': '1Ki', 'II Kings': '2Ki', 'I Chronicles': '1Ch', 'II Chronicles': '2Ch',
    'Ezra': 'Ezr', 'Nehemiah': 'Neh', 'Esther': 'Est', 'Job': 'Job',
    'Psalms': 'Psa', 'Proverbs': 'Pro', 'Ecclesiastes': 'Ecc', 'Song of Solomon': 'Son',
    'Isaiah': 'Isa', 'Jeremiah': 'Jer', 'Lamentations': 'Lam', 'Ezekiel': 'Eze', 'Daniel': 'Dan',
    'Hosea': 'Hos', 'Joel': 'Joe', 'Amos': 'Amo', 'Obadiah': 'Oba', 'Jonah': 'Jon',
    'Micah': 'Mic', 'Nahum': 'Nah', 'Habakkuk': 'Hab', 'Zephaniah': 'Zep', 'Haggai': 'Hag',
    'Zechariah': 'Zac', 'Malachi': 'Mal',
    # Novo Testamento
    'Matthew': 'Mat', 'Mark': 'Mar', 'Luke': 'Luk', 'John': 'Joh',
    'Acts': 'Act', 'Romans': 'Rom', 'I Corinthians': '1Co', 'II Corinthians': '2Co',
    'Galatians': 'Gal', 'Ephesians': 'Eph', 'Philippians': 'Phi', 'Colossians': 'Col',
    'I Thessalonians': '1Th', 'II Thessalonians': '2Th', 'I Timothy': '1Ti', 'II Timothy': '2Ti',
    'Titus': 'Tit', 'Philemon': 'Phm', 'Hebrews': 'Heb', 'James': 'Jam',
    'I Peter': '1Pe', 'II Peter': '2Pe', 'I John': '1Jo', 'II John': '2Jo', 'III John': '3Jo',
    'Jude': 'Jud', 'Revelation of John': 'Rev', 'Revelation': 'Rev'
}

def create_tables(cursor):
    """Cria tabelas se não existirem"""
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
    """Parse referência bíblica: Genesis 1:1"""
    match = re.match(r'\$\$\$(.+?)\s+(\d+):(\d+)', ref_line)
    if match:
        book_name = match.group(1).strip()
        chapter = int(match.group(2))
        verse = int(match.group(3))
        book_code = BOOK_MAPPING.get(book_name)
        return book_code, chapter, verse
    return None, None, None

def get_verse_id(cursor, book_code, chapter_num, verse_num):
    """Busca verse_id fazendo JOIN com chapters e books"""
    cursor.execute("""
        SELECT v.verse_id 
        FROM verses v
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE b.book_code = ? AND c.chapter_number = ? AND v.verse_number = ?
    """, (book_code, chapter_num, verse_num))
    
    result = cursor.fetchone()
    return result[0] if result else None

def import_clarke_imp(db_path, imp_path):
    """Importa Clarke do formato IMP"""
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    print("📋 Criando tabelas...")
    create_tables(cursor)
    
    # Verificar se já existe
    cursor.execute("SELECT commentary_id FROM commentaries WHERE commentary_code = 'clarke'")
    existing = cursor.fetchone()
    
    if existing:
        print(f"⚠️  Clarke já existe (ID {existing[0]}). Removendo...")
        cursor.execute("DELETE FROM commentary_entries WHERE commentary_id = ?", (existing[0],))
        cursor.execute("DELETE FROM commentaries WHERE commentary_id = ?", (existing[0],))
        conn.commit()
    
    # Inserir metadados
    cursor.execute("""
        INSERT INTO commentaries (commentary_code, commentary_name, author, description, language)
        VALUES (?, ?, ?, ?, ?)
    """, (
        'clarke',
        "Adam Clarke's Commentary",
        'Adam Clarke',
        "Adam Clarke's Commentary and critical notes on the Bible (1760-1832)",
        'en'
    ))
    
    commentary_id = cursor.lastrowid
    print(f"✅ Comentário registrado: ID {commentary_id}")
    
    # Processar arquivo IMP
    print(f"\n📖 Processando {imp_path}...")
    
    imported = 0
    skipped = 0
    current_ref = None
    current_content = []
    
    with open(imp_path, 'r', encoding='utf-8', errors='ignore') as f:
        for line in f:
            line = line.rstrip('\n')
            
            # Nova referência
            if line.startswith('$$$'):
                # Salvar comentário anterior
                if current_ref and current_content:
                    book_code, chapter, verse = current_ref
                    content = '\n'.join(current_content)
                    clean_content = strip_markup(content)
                    
                    if clean_content and len(clean_content) > 10:
                        verse_id = get_verse_id(cursor, book_code, chapter, verse)
                        
                        if verse_id:
                            cursor.execute("""
                                INSERT INTO commentary_entries 
                                (commentary_id, verse_id, book_code, chapter, verse, content)
                                VALUES (?, ?, ?, ?, ?, ?)
                            """, (commentary_id, verse_id, book_code, chapter, verse, clean_content))
                            
                            imported += 1
                            
                            if imported % 500 == 0:
                                print(f"  ⏳ {imported} comentários importados...")
                                conn.commit()
                        else:
                            skipped += 1
                    else:
                        skipped += 1
                
                # Nova referência
                book_code, chapter, verse = parse_reference(line)
                current_ref = (book_code, chapter, verse) if book_code else None
                current_content = []
            
            else:
                # Conteúdo do comentário
                if current_ref:
                    current_content.append(line)
    
    # Salvar último comentário
    if current_ref and current_content:
        book_code, chapter, verse = current_ref
        content = '\n'.join(current_content)
        clean_content = strip_markup(content)
        
        if clean_content and len(clean_content) > 10:
            verse_id = get_verse_id(cursor, book_code, chapter, verse)
            
            if verse_id:
                cursor.execute("""
                    INSERT INTO commentary_entries 
                    (commentary_id, verse_id, book_code, chapter, verse, content)
                    VALUES (?, ?, ?, ?, ?, ?)
                """, (commentary_id, verse_id, book_code, chapter, verse, clean_content))
                imported += 1
    
    # Atualizar total
    cursor.execute("""
        UPDATE commentaries 
        SET total_entries = ?
        WHERE commentary_id = ?
    """, (imported, commentary_id))
    
    conn.commit()
    conn.close()
    
    print(f"\n🎉 Importação concluída!")
    print(f"   📊 {imported} comentários importados, {skipped} ignorados")

if __name__ == '__main__':
    import_clarke_imp(
        '/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db',
        '/home/ubuntu/upload/Comentários_Versículo_a_Versículo/clarke.imp'
    )
