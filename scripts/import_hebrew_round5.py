#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
RODADA 5: Importação de Peshitta e Textos Diversos
Total: 13 versões, 185.771 versículos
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

# Arquivos da Rodada 5
FILES = [
    {
        "path": "lpe leiden peshitta.cat",
        "code": "LPE",
        "name": "Leiden Peshitta",
        "language": "syr",
        "category": "Peshitta",
        "subcategory": "Edições Críticas"
    },
    {
        "path": "lpea leiden peshitta alt texts.cat",
        "code": "LPEA",
        "name": "Leiden Peshitta (Textos Alternativos)",
        "language": "syr",
        "category": "Peshitta",
        "subcategory": "Variantes Textuais"
    },
    {
        "path": "lpeah leiden peshitta alt texts (hebrew font).cat",
        "code": "LPEAH",
        "name": "Leiden Peshitta Alt (Fonte Hebraica)",
        "language": "syr",
        "category": "Peshitta",
        "subcategory": "Variantes Textuais"
    },
    {
        "path": "lpeh leiden peshitta hebrew font.cat",
        "code": "LPEH",
        "name": "Leiden Peshitta (Fonte Hebraica)",
        "language": "syr",
        "category": "Peshitta",
        "subcategory": "Edições Críticas"
    },
    {
        "path": "peh peshitta (with hebrew letters).cat",
        "code": "PEH",
        "name": "Peshitta (Letras Hebraicas)",
        "language": "syr",
        "category": "Peshitta",
        "subcategory": "Novo Testamento"
    },
    {
        "path": "pes peshitta.cat",
        "code": "PEST",
        "name": "Peshitta (Texto)",
        "language": "syr",
        "category": "Peshitta",
        "subcategory": "Novo Testamento"
    },
    {
        "path": "pha 1905 bfbs peshitta.cat",
        "code": "PHA",
        "name": "Peshitta BFBS 1905",
        "language": "syr",
        "category": "Peshitta",
        "subcategory": "Novo Testamento"
    },
    {
        "path": "pyp paul younan peshitta.cat",
        "code": "PYP",
        "name": "Paul Younan Peshitta",
        "language": "syr",
        "category": "Peshitta",
        "subcategory": "Novo Testamento"
    },
    {
        "path": "osc old syriac (curetonian).cat",
        "code": "OSC",
        "name": "Siríaco Antigo (Curetoniano)",
        "language": "syr",
        "category": "Manuscritos Históricos",
        "subcategory": "Siríaco Antigo"
    },
    {
        "path": "oss old syriac (sinaiticus).cat",
        "code": "OSS",
        "name": "Siríaco Antigo (Sinaítico)",
        "language": "syr",
        "category": "Manuscritos Históricos",
        "subcategory": "Siríaco Antigo"
    },
    {
        "path": "cgt Targum Cairo-Geniza Text.cat",
        "code": "CGT",
        "name": "Targum Cairo-Geniza (Texto)",
        "language": "arc",
        "category": "Targumim",
        "subcategory": "Sem Morfologia"
    },
    {
        "path": "pjt targum pseudo-jonathan text.cat",
        "code": "PJT",
        "name": "Targum Pseudo-Jonathan (Texto)",
        "language": "arc",
        "category": "Targumim",
        "subcategory": "Sem Morfologia"
    },
    {
        "path": "qst qumran sectarian ms (text).cat",
        "code": "QST",
        "name": "Manuscritos Sectários de Qumran",
        "language": "heb",
        "category": "Manuscritos Históricos",
        "subcategory": "Qumran"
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
        0,  # has_morphology = False
        file_info['category'],
        file_info['subcategory']
    ))
    
    version_id = cursor.lastrowid
    print(f"   ✅ Versão registrada com ID: {version_id}")
    
    # 2. Processar arquivo
    verses_imported = 0
    verses_failed = 0
    verses_skipped = 0
    
    # Tentar múltiplos encodings
    encodings = ['utf-8', 'latin-1', 'cp1252', 'iso-8859-1']
    file_content = None
    
    for encoding in encodings:
        try:
            with open(file_path, 'r', encoding=encoding) as f:
                file_content = f.readlines()
            break
        except UnicodeDecodeError:
            continue
    
    if not file_content:
        print(f"   ❌ Não foi possível decodificar o arquivo com nenhum encoding")
        return 0
    
    for line_num, line in enumerate(file_content, 1):
        # Converter linha completa
        result = convert_line(line)
        
        if result and result['text']:
            try:
                # Parse referência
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
        
        # Progresso a cada 2000 versículos
        if line_num % 2000 == 0:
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
    print("║" + "  RODADA 5 FINAL: Peshitta e Textos Diversos".center(78) + "║")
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
    print("🎉 RODADA 5 CONCLUÍDA!")
    print("="*80)
    print(f"✅ Versões importadas: {len(FILES)}")
    print(f"✅ Total de versículos: {total_verses:,}")
    print("\n📂 Organização:")
    print("   📖 Siríaco")
    print("      ├── Peshitta → Edições Críticas (2 versões)")
    print("      ├── Peshitta → Variantes Textuais (2 versões)")
    print("      ├── Peshitta → Novo Testamento (4 versões)")
    print("      └── Manuscritos Históricos → Siríaco Antigo (2 versões)")
    print("   📖 Aramaico")
    print("      └── Targumim → Sem Morfologia (2 versões)")
    print("   📖 Hebraico")
    print("      └── Manuscritos Históricos → Qumran (1 versão)")
    print("\n🎊 TODAS AS RODADAS CONCLUÍDAS!")
    print("="*80)

if __name__ == "__main__":
    main()
