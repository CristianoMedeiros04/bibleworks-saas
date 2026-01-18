#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
RODADA 3: Importação de Textos com Cantilação
Total: 5 versões, 59.141 versículos
"""

import sys
import os
import sqlite3
import json
from pathlib import Path

# Adicionar diretório de scripts ao path
sys.path.append(str(Path(__file__).parent))

from hebrew_converter_v2 import convert_line

# Configurações
BASE_DIR = Path("/home/ubuntu/upload/Hebraico_new/Hebraico")
DB_PATH = Path("/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db")

# Arquivos da Rodada 3
FILES = [
    {
        "path": "wtt.cat",
        "code": "WTT",
        "name": "Westminster Leningrad Codex",
        "language": "heb",
        "category": "Textos Massoréticos (AT)",
        "subcategory": "Com Cantilação"
    },
    {
        "path": "bhs bhs (2nd ed) hebrew old testament.cat",
        "code": "BHS",
        "name": "Biblia Hebraica Stuttgartensia 2ª Ed",
        "language": "heb",
        "category": "Textos Massoréticos (AT)",
        "subcategory": "Com Cantilação"
    },
    {
        "path": "smp samaritan pentateuch.cat",
        "code": "SMP",
        "name": "Pentateuco Samaritano",
        "language": "heb",
        "category": "Manuscritos Históricos",
        "subcategory": "Samaritano"
    },
    {
        "path": "wttsmp leningrad codex for comparison with smp.cat",
        "code": "WTTSMP",
        "name": "Leningrad para Comparação com SMP",
        "language": "heb",
        "category": "Manuscritos Históricos",
        "subcategory": "Samaritano"
    },
    {
        "path": "sirt hebrew sirach.cat",
        "code": "SIRT",
        "name": "Sirach Hebraico",
        "language": "heb",
        "category": "Outros Textos",
        "subcategory": "Apócrifos"
    }
]

# Mapeamento de códigos de livros (BibleWorks → Banco)
BOOK_CODE_MAP = {
    'Esr': 'Ezr',
    'Ess': 'Est',
    'Law': 'Lam',
    'Lay': 'Lam',
}

# Cache de IDs
book_cache = {}
chapter_cache = {}
verse_cache = {}

def get_book_id(cursor, book_code):
    """Obtém book_id a partir do book_code"""
    if book_code not in book_cache:
        result = cursor.execute(
            "SELECT book_id FROM books WHERE book_code = ?",
            (book_code,)
        ).fetchone()
        if result:
            book_cache[book_code] = result[0]
        else:
            return None
    return book_cache.get(book_code)

def get_chapter_id(cursor, book_id, chapter_number):
    """Obtém chapter_id"""
    key = (book_id, chapter_number)
    if key not in chapter_cache:
        result = cursor.execute(
            "SELECT chapter_id FROM chapters WHERE book_id = ? AND chapter_number = ?",
            (book_id, chapter_number)
        ).fetchone()
        if result:
            chapter_cache[key] = result[0]
        else:
            return None
    return chapter_cache.get(key)

def get_verse_id(cursor, chapter_id, verse_number):
    """Obtém verse_id"""
    key = (chapter_id, verse_number)
    if key not in verse_cache:
        result = cursor.execute(
            "SELECT verse_id FROM verses WHERE chapter_id = ? AND verse_number = ?",
            (chapter_id, verse_number)
        ).fetchone()
        if result:
            verse_cache[key] = result[0]
        else:
            return None
    return verse_cache.get(key)

def import_version(conn, file_info):
    """Importa uma versão completa"""
    file_path = BASE_DIR / file_info['path']
    
    if not file_path.exists():
        print(f"❌ Arquivo não encontrado: {file_path}")
        return 0
    
    print(f"\n{'='*80}")
    print(f"📖 Importando: {file_info['name']} ({file_info['code']})")
    print(f"{'='*80}")
    
    cursor = conn.cursor()
    
    # 1. Registrar versão na tabela text_versions
    cursor.execute("""
        INSERT INTO text_versions 
        (version_code, version_name, language_code, version_type, has_morphology, category, subcategory)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (
        file_info['code'],
        file_info['name'],
        file_info['language'],
        'Original',
        0,  # has_morphology = False (textos com cantilação não têm morfologia)
        file_info['category'],
        file_info['subcategory']
    ))
    
    version_id = cursor.lastrowid
    print(f"   ✅ Versão registrada com ID: {version_id}")
    
    # 2. Processar arquivo
    verses_imported = 0
    verses_failed = 0
    verses_skipped = 0
    
    with open(file_path, 'r', encoding='utf-8') as f:
        for line_num, line in enumerate(f, 1):
            # Converter linha completa
            result = convert_line(line)
            
            if result and result['text']:
                try:
                    # Parse referência (Gen 1:1)
                    ref = result['reference']
                    book_chapter, verse_str = ref.rsplit(':', 1)
                    book_code, chapter_str = book_chapter.rsplit(' ', 1)
                    
                    # Aplicar mapeamento de códigos
                    book_code = BOOK_CODE_MAP.get(book_code, book_code)
                    
                    chapter_number = int(chapter_str)
                    verse_number = int(verse_str)
                    
                    # Obter IDs do banco
                    book_id = get_book_id(cursor, book_code)
                    if not book_id:
                        verses_skipped += 1
                        continue
                    
                    chapter_id = get_chapter_id(cursor, book_id, chapter_number)
                    if not chapter_id:
                        verses_skipped += 1
                        continue
                    
                    verse_id = get_verse_id(cursor, chapter_id, verse_number)
                    if not verse_id:
                        verses_skipped += 1
                        continue
                    
                    # Inserir versículo (sem morfologia)
                    cursor.execute("""
                        INSERT INTO version_verses 
                        (version_id, verse_id, verse_text, morphology)
                        VALUES (?, ?, ?, NULL)
                    """, (
                        version_id,
                        verse_id,
                        result['text']
                    ))
                    
                    verses_imported += 1
                    
                except Exception as e:
                    verses_failed += 1
                    if verses_failed <= 5:  # Mostrar apenas os 5 primeiros erros
                        print(f"   ⚠️  Erro linha {line_num}: {e}")
            else:
                verses_failed += 1
            
            # Progresso a cada 1000 versículos
            if line_num % 1000 == 0:
                print(f"   Processadas {line_num:,} linhas... ({verses_imported:,} importados, {verses_skipped:,} ignorados)")
    
    conn.commit()
    
    print(f"\n✅ Importação concluída!")
    print(f"   📊 Versículos importados: {verses_imported:,}")
    if verses_skipped > 0:
        print(f"   ⏭️  Versículos ignorados (não encontrados no banco): {verses_skipped:,}")
    if verses_failed > 0:
        print(f"   ⚠️  Versículos com falha: {verses_failed:,}")
    
    return verses_imported

def main():
    """Função principal"""
    print("╔" + "="*78 + "╗")
    print("║" + " "*78 + "║")
    print("║" + "  RODADA 3: Textos com Cantilação".center(78) + "║")
    print("║" + "  Schema Completo v2.1".center(78) + "║")
    print("║" + " "*78 + "║")
    print("╚" + "="*78 + "╝")
    
    # Conectar ao banco
    conn = sqlite3.connect(DB_PATH)
    
    total_verses = 0
    
    # Importar cada versão
    for file_info in FILES:
        verses = import_version(conn, file_info)
        total_verses += verses
    
    conn.close()
    
    # Relatório final
    print("\n" + "="*80)
    print("🎉 RODADA 3 CONCLUÍDA!")
    print("="*80)
    print(f"✅ Versões importadas: {len(FILES)}")
    print(f"✅ Total de versículos: {total_verses:,}")
    print("\n📂 Organização:")
    print("   📖 Hebraico")
    print("      ├── Textos Massoréticos (AT) → Com Cantilação (2 versões)")
    print("      ├── Manuscritos Históricos → Samaritano (2 versões)")
    print("      └── Outros Textos → Apócrifos (1 versão)")
    print("\n🔜 Próximo: RODADA 4 (Novo Testamento Hebraico)")
    print("="*80)

if __name__ == "__main__":
    main()
