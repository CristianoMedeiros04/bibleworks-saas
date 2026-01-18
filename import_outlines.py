#!/usr/bin/env python3
"""
Script para importar estrutura de outlines bíblicos do JSON para o banco de dados
"""
import json
import sqlite3
import sys
from pathlib import Path

# Mapeamento de nomes de livros para códigos
BOOK_NAME_TO_CODE = {
    "Genesis": "Gen", "Exodus": "Exo", "Leviticus": "Lev", "Numbers": "Num", "Deuteronomy": "Deu",
    "Joshua": "Jos", "Judges": "Jdg", "Ruth": "Rut", "1 Samuel": "1Sa", "2 Samuel": "2Sa",
    "1 Kings": "1Ki", "2 Kings": "2Ki", "1 Chronicles": "1Ch", "2 Chronicles": "2Ch",
    "Ezra": "Ezr", "Nehemiah": "Neh", "Esther": "Est", "Job": "Job", "Psalms": "Psa",
    "Proverbs": "Pro", "Ecclesiastes": "Ecc", "Song of Solomon": "Sng", "Isaiah": "Isa",
    "Jeremiah": "Jer", "Lamentations": "Lam", "Ezekiel": "Eze", "Daniel": "Dan",
    "Hosea": "Hos", "Joel": "Joe", "Amos": "Amo", "Obadiah": "Oba", "Jonah": "Jon",
    "Micah": "Mic", "Nahum": "Nah", "Habakkuk": "Hab", "Zephaniah": "Zep", "Haggai": "Hag",
    "Zechariah": "Zec", "Malachi": "Mal",
    "Matthew": "Mat", "Mark": "Mar", "Luke": "Luk", "John": "Joh", "Acts": "Act",
    "Romans": "Rom", "1 Corinthians": "1Co", "2 Corinthians": "2Co", "Galatians": "Gal",
    "Ephesians": "Eph", "Philippians": "Php", "Colossians": "Col", "1 Thessalonians": "1Th",
    "2 Thessalonians": "2Th", "1 Timothy": "1Ti", "2 Timothy": "2Ti", "Titus": "Tit",
    "Philemon": "Phm", "Hebrews": "Heb", "James": "Jas", "1 Peter": "1Pe", "2 Peter": "2Pe",
    "1 John": "1Jo", "2 John": "2Jo", "3 John": "3Jo", "Jude": "Jud", "Revelation": "Rev"
}

def process_section(conn, book_code, section, parent_id=None, level=1, order_index=0):
    """
    Processa uma seção recursivamente e insere no banco
    Retorna o outline_id da seção inserida
    """
    cursor = conn.cursor()
    
    # Pular seções sem referência (metadata incompleta)
    if section.get('reference') is None:
        print(f"  ⚠️  Pulando seção sem referência: {section.get('title', 'Sem título')}")
        return None
    
    # Inserir seção atual
    cursor.execute("""
        INSERT INTO book_outlines (
            book_code, parent_id, level, order_index,
            title, start_chapter, start_verse, end_chapter, end_verse
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        book_code,
        parent_id,
        level,
        order_index,
        section['title'],
        section['reference']['start']['chapter'],
        section['reference']['start']['verse'],
        section['reference']['end']['chapter'],
        section['reference']['end']['verse']
    ))
    
    section_id = cursor.lastrowid
    
    # Processar subseções recursivamente
    if 'subsections' in section and section['subsections']:
        for idx, subsection in enumerate(section['subsections']):
            process_section(conn, book_code, subsection, section_id, level + 1, idx)
    
    return section_id

def import_outlines(json_path, db_path):
    """Importa outlines do JSON para o banco de dados"""
    
    # Ler JSON
    print(f"Lendo {json_path}...")
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    # Conectar ao banco
    print(f"Conectando ao banco {db_path}...")
    conn = sqlite3.connect(db_path)
    
    try:
        # Limpar tabela existente
        print("Limpando tabela book_outlines...")
        conn.execute("DELETE FROM book_outlines")
        conn.commit()
        
        total_sections = 0
        
        # Processar cada livro
        for book_name, book_data in data.items():
            book_code = BOOK_NAME_TO_CODE.get(book_name)
            
            if not book_code:
                print(f"⚠️  Código não encontrado para: {book_name}")
                continue
            
            print(f"Processando {book_name} ({book_code})...")
            
            # Processar seções do livro
            for idx, section in enumerate(book_data['sections']):
                process_section(conn, book_code, section, None, 1, idx)
                total_sections += 1
        
        conn.commit()
        
        # Estatísticas
        cursor = conn.cursor()
        cursor.execute("SELECT COUNT(*) FROM book_outlines")
        total_entries = cursor.fetchone()[0]
        
        cursor.execute("SELECT COUNT(DISTINCT book_code) FROM book_outlines")
        total_books = cursor.fetchone()[0]
        
        print(f"\n✅ Importação concluída!")
        print(f"   📚 {total_books} livros")
        print(f"   📖 {total_entries} entradas de outline")
        
        # Exemplo: Gênesis 1:1
        print(f"\n🔍 Teste: Gênesis 1:1")
        cursor.execute("""
            SELECT title, start_chapter, start_verse, end_chapter, end_verse, level
            FROM book_outlines
            WHERE book_code = 'Gen'
              AND (
                (start_chapter < 1 OR (start_chapter = 1 AND start_verse <= 1))
                AND (end_chapter > 1 OR (end_chapter = 1 AND end_verse >= 1))
              )
            ORDER BY level DESC, start_chapter, start_verse
            LIMIT 1
        """)
        result = cursor.fetchone()
        if result:
            print(f"   Perícope encontrada: {result[0]} ({result[1]}:{result[2]}-{result[3]}:{result[4]}) [nível {result[5]}]")
        else:
            print(f"   ⚠️  Nenhuma perícope encontrada")
        
    except Exception as e:
        print(f"❌ Erro: {e}")
        conn.rollback()
        raise
    finally:
        conn.close()

if __name__ == "__main__":
    json_path = "/home/ubuntu/upload/bibleOutlines.json"
    db_path = "/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db"
    
    if not Path(json_path).exists():
        print(f"❌ Arquivo não encontrado: {json_path}")
        sys.exit(1)
    
    if not Path(db_path).exists():
        print(f"❌ Banco de dados não encontrado: {db_path}")
        sys.exit(1)
    
    import_outlines(json_path, db_path)
