#!/usr/bin/env python3
"""
Script de Extração e Conversão Completa
Extrai 3 versões bíblicas (ARA, NA28, WTM) do v27_database
Converte códigos de inglês para português (2 letras)
Importa para bibleworks_v27_minimal.db
"""

import sqlite3
import os
from pathlib import Path

# Mapeamento COMPLETO: Inglês (3 letras) → Português (2 letras)
BOOK_CODE_MAPPING = {
    # Antigo Testamento
    'Gen': 'Gn', 'Exo': 'Êx', 'Lev': 'Lv', 'Num': 'Nm', 'Deu': 'Dt',
    'Jos': 'Js', 'Jdg': 'Jz', 'Rut': 'Rt', '1Sa': '1Sm', '2Sa': '2Sm',
    '1Ki': '1Rs', '2Ki': '2Rs', '1Ch': '1Cr', '2Ch': '2Cr',
    'Ezr': 'Ed', 'Neh': 'Ne', 'Est': 'Et', 'Job': 'Jó', 'Psa': 'Sl',
    'Pro': 'Pv', 'Ecc': 'Ec', 'Son': 'Ct', 'Isa': 'Is', 'Jer': 'Jr',
    'Lam': 'Lm', 'Eze': 'Ez', 'Dan': 'Dn', 'Hos': 'Os', 'Joe': 'Jl',
    'Amo': 'Am', 'Oba': 'Ob', 'Jon': 'Jn', 'Mic': 'Mq', 'Nah': 'Na',
    'Hab': 'Hc', 'Zep': 'Sf', 'Hag': 'Ag', 'Zac': 'Zc', 'Mal': 'Ml',
    # Novo Testamento
    'Mat': 'Mt', 'Mar': 'Mc', 'Luk': 'Lc', 'Joh': 'Jo', 'Act': 'At',
    'Rom': 'Rm', '1Co': '1Co', '2Co': '2Co', 'Gal': 'Gl', 'Eph': 'Ef',
    'Phi': 'Fp', 'Col': 'Cl', '1Th': '1Ts', '2Th': '2Ts', '1Ti': '1Tm',
    '2Ti': '2Tm', 'Tit': 'Tt', 'Phm': 'Fm', 'Heb': 'Hb', 'Jam': 'Tg',
    '1Pe': '1Pe', '2Pe': '2Pe', '1Jo': '1Jo', '2Jo': '2Jo', '3Jo': '3Jo',
    'Jud': 'Jd', 'Rev': 'Ap'
}

# Caminhos
SOURCE_DB = '/home/ubuntu/upload/v27_database'
TARGET_DB = '/home/ubuntu/bibleworks_saas/bibleworks_v27_minimal.db'

def convert_book_code(eng_code):
    """Converte código inglês para português"""
    return BOOK_CODE_MAPPING.get(eng_code, eng_code)

def extract_and_convert():
    """Extrai dados do v27_database e converte para português"""
    
    print("=" * 80)
    print("EXTRAÇÃO E CONVERSÃO COMPLETA - BibleWorks v27")
    print("=" * 80)
    
    # Conectar aos bancos
    print("\n[1/7] Conectando aos bancos de dados...")
    source_conn = sqlite3.connect(SOURCE_DB)
    target_conn = sqlite3.connect(TARGET_DB)
    source_cur = source_conn.cursor()
    target_cur = target_conn.cursor()
    
    # Limpar tabelas existentes
    print("\n[2/7] Limpando tabelas existentes...")
    target_cur.execute("DELETE FROM version_verses")
    target_cur.execute("DELETE FROM verses")
    target_cur.execute("DELETE FROM chapters")
    target_cur.execute("DELETE FROM books")
    target_cur.execute("DELETE FROM text_versions")
    target_conn.commit()
    
    # Extrair e converter books
    print("\n[3/7] Extraindo e convertendo livros (66 livros)...")
    source_cur.execute("""
        SELECT book_id, book_code, book_name, book_name_english, testament_id, book_order, chapter_count, is_apocryphal
        FROM books
        WHERE book_order <= 66
        ORDER BY book_order
    """)
    books = source_cur.fetchall()
    
    book_mapping = {}  # old_book_id → new_book_id
    for book_id, book_code, book_name, book_name_english, testament_id, book_order, chapter_count, is_apocryphal in books:
        pt_code = convert_book_code(book_code)
        target_cur.execute("""
            INSERT INTO books (book_id, book_code, book_name, book_name_english, testament_id, book_order, chapter_count, is_apocryphal)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (book_id, pt_code, book_name, book_name_english, testament_id, book_order, chapter_count, is_apocryphal))
        book_mapping[book_id] = book_id
        print(f"  {book_code} → {pt_code} | {book_name} ({chapter_count} caps)")
    
    target_conn.commit()
    print(f"✓ {len(books)} livros convertidos")
    
    # Extrair versões
    print("\n[4/7] Extraindo versões bíblicas...")
    source_cur.execute("""
        SELECT version_id, version_code, version_name, language_code, version_type,
               has_morphology, has_strong_codes, publication_year, encoding,
               copyright_info, category, subcategory, display_order
        FROM text_versions
        WHERE version_id IN (354, 220, 436)
    """)
    versions = source_cur.fetchall()
    
    for row in versions:
        target_cur.execute("""
            INSERT INTO text_versions (
                version_id, version_code, version_name, language_code, version_type,
                has_morphology, has_strong_codes, publication_year, encoding,
                copyright_info, category, subcategory, display_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, row)
        print(f"  {row[1]} - {row[2]}")
    
    target_conn.commit()
    print(f"✓ {len(versions)} versões inseridas")
    
    # Extrair chapters
    print("\n[5/7] Extraindo capítulos...")
    source_cur.execute("""
        SELECT c.chapter_id, c.book_id, c.chapter_number, c.verse_count
        FROM chapters c
        JOIN books b ON c.book_id = b.book_id
        WHERE b.book_order <= 66
        ORDER BY b.book_order, c.chapter_number
    """)
    chapters = source_cur.fetchall()
    
    for chapter_id, book_id, chapter_number, verse_count in chapters:
        target_cur.execute("""
            INSERT INTO chapters (chapter_id, book_id, chapter_number, verse_count)
            VALUES (?, ?, ?, ?)
        """, (chapter_id, book_id, chapter_number, verse_count))
    
    target_conn.commit()
    print(f"✓ {len(chapters)} capítulos inseridos")
    
    # Extrair verses
    print("\n[6/7] Extraindo versículos...")
    source_cur.execute("""
        SELECT v.verse_id, v.chapter_id, v.verse_number, v.verse_reference, v.word_count
        FROM verses v
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE b.book_order <= 66
        ORDER BY b.book_order, c.chapter_number, v.verse_number
    """)
    verses = source_cur.fetchall()
    
    for verse_id, chapter_id, verse_number, verse_reference, word_count in verses:
        # Converter book_code na referência
        parts = verse_reference.split(' ')
        if len(parts) >= 1:
            old_code = parts[0]
            new_code = convert_book_code(old_code)
            new_reference = new_code + ' ' + ' '.join(parts[1:]) if len(parts) > 1 else new_code
        else:
            new_reference = verse_reference
        
        target_cur.execute("""
            INSERT INTO verses (verse_id, chapter_id, verse_number, verse_reference, word_count)
            VALUES (?, ?, ?, ?, ?)
        """, (verse_id, chapter_id, verse_number, new_reference, word_count))
    
    target_conn.commit()
    print(f"✓ {len(verses)} versículos inseridos")
    
    # Extrair version_verses (textos)
    print("\n[7/7] Extraindo textos das versões...")
    total_texts = 0
    for row in versions:
        version_id, version_code = row[0], row[1]
        print(f"\n  Processando {version_code}...")
        source_cur.execute("""
            SELECT vv.verse_id, vv.version_id, vv.verse_text
            FROM version_verses vv
            JOIN verses v ON vv.verse_id = v.verse_id
            JOIN chapters c ON v.chapter_id = c.chapter_id
            JOIN books b ON c.book_id = b.book_id
            WHERE vv.version_id = ? AND b.book_order <= 66
            ORDER BY b.book_order, c.chapter_number, v.verse_number
        """, (version_id,))
        texts = source_cur.fetchall()
        
        for verse_id, vid, verse_text in texts:
            target_cur.execute("""
                INSERT INTO version_verses (verse_id, version_id, verse_text)
                VALUES (?, ?, ?)
            """, (verse_id, vid, verse_text))
        
        target_conn.commit()
        print(f"    ✓ {len(texts)} versículos de {version_code}")
        total_texts += len(texts)
    
    # Estatísticas finais
    print("\n" + "=" * 80)
    print("EXTRAÇÃO CONCLUÍDA COM SUCESSO!")
    print("=" * 80)
    print(f"\n📊 Estatísticas:")
    print(f"  • Livros: {len(books)}")
    print(f"  • Capítulos: {len(chapters)}")
    print(f"  • Versículos únicos: {len(verses)}")
    print(f"  • Textos de versículos: {total_texts}")
    print(f"  • Versões: {len(versions)}")
    print(f"\n✅ Banco atualizado: {TARGET_DB}")
    print(f"📦 Tamanho: {os.path.getsize(TARGET_DB) / 1024 / 1024:.2f} MB")
    
    # Fechar conexões
    source_conn.close()
    target_conn.close()

if __name__ == '__main__':
    extract_and_convert()
