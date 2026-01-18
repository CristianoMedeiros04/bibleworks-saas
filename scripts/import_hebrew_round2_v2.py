#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
RODADA 2: Importação de Targumim e Peshitta com Morfologia
Adaptado para schema completo do banco v2.1
Total: 6 versões, 108.360 versículos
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

# Arquivos da Rodada 2
FILES = [
    {
        "path": "tam targumim (aramaic ot) (morphology).cat",
        "code": "TAM",
        "name": "Targumim Aramaico (AT) com Morfologia",
        "language": "arc",  # Aramaico
        "category": "Targumim",
        "subcategory": "Com Morfologia"
    },
    {
        "path": "cgm targum cairo-geniza morphology.cat",
        "code": "CGM",
        "name": "Targum Cairo-Geniza com Morfologia",
        "language": "arc",
        "category": "Targumim",
        "subcategory": "Com Morfologia"
    },
    {
        "path": "nfm targum neofiti morphology.cat",
        "code": "NFM",
        "name": "Targum Neofiti com Morfologia",
        "language": "arc",
        "category": "Targumim",
        "subcategory": "Com Morfologia"
    },
    {
        "path": "pjm targum pseudo-jonathan morphology.cat",
        "code": "PJM",
        "name": "Targum Pseudo-Jonathan com Morfologia",
        "language": "arc",
        "category": "Targumim",
        "subcategory": "Com Morfologia"
    },
    {
        "path": "pem magera peshitta morphology (2006).cat",
        "code": "PEM",
        "name": "Peshitta Magera (2006) com Morfologia",
        "language": "syr",  # Siríaco
        "category": "Peshitta",
        "subcategory": "Com Morfologia"
    },
    {
        "path": "pmh magiera peshitta morphology (hebrew font).cat",
        "code": "PMH",
        "name": "Peshitta Magiera (Fonte Hebraica) com Morfologia",
        "language": "syr",
        "category": "Peshitta",
        "subcategory": "Com Morfologia"
    }
]

# Mapeamento de códigos de livros (BibleWorks → Banco)
BOOK_CODE_MAP = {
    'Esr': 'Ezr',  # Esdras
    'Ess': 'Est',  # Ester
    'Law': 'Lam',  # Lamentações
    'Lay': 'Lam',  # Lamentações (alternativo)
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
        1,  # has_morphology = True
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
                    
                    # Preparar morfologia JSON
                    morphology_json = None
                    if result['morphology']:
                        morphology_json = json.dumps(result['morphology'], ensure_ascii=False)
                    
                    # Inserir versículo
                    cursor.execute("""
                        INSERT INTO version_verses 
                        (version_id, verse_id, verse_text, morphology)
                        VALUES (?, ?, ?, ?)
                    """, (
                        version_id,
                        verse_id,
                        result['text'],
                        morphology_json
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
        print(f"   ⏭️  Versículos ignorados (livro não encontrado): {verses_skipped:,}")
    if verses_failed > 0:
        print(f"   ⚠️  Versículos com falha: {verses_failed:,}")
    
    return verses_imported

def main():
    """Função principal"""
    print("╔" + "="*78 + "╗")
    print("║" + " "*78 + "║")
    print("║" + "  RODADA 2: Targumim e Peshitta com Morfologia".center(78) + "║")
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
    print("🎉 RODADA 2 CONCLUÍDA!")
    print("="*80)
    print(f"✅ Versões importadas: {len(FILES)}")
    print(f"✅ Total de versículos: {total_verses:,}")
    print(f"✅ Idiomas: Aramaico (4 versões), Siríaco (2 versões)")
    print("\n📂 Organização:")
    print("   📖 Aramaico")
    print("      └── Targumim → Com Morfologia (4 versões)")
    print("   📖 Siríaco")
    print("      └── Peshitta → Com Morfologia (2 versões)")
    print("\n🔜 Próximo: RODADA 3 (Textos com Cantilação)")
    print("="*80)

if __name__ == "__main__":
    main()
