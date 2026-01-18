#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Diagnóstico de versículos rejeitados pelo banco de dados
"""

import sys
import sqlite3
from pathlib import Path
from collections import Counter

sys.path.append(str(Path(__file__).parent))
from hebrew_converter_v2 import convert_line

DB_PATH = Path("/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db")
FILE_PATH = Path("/home/ubuntu/upload/Hebraico_new/Hebraico/tam targumim (aramaic ot) (morphology).cat")

BOOK_CODE_MAP = {
    'Esr': 'Ezr',
    'Ess': 'Est',
    'Law': 'Lam',
    'Lay': 'Lam',
}

print("="*80)
print("DIAGNÓSTICO DE REJEIÇÕES NO BANCO DE DADOS")
print("="*80)

conn = sqlite3.connect(DB_PATH)
cursor = conn.cursor()

# Caches
book_cache = {}
chapter_cache = {}
verse_cache = {}

def get_book_id(book_code):
    if book_code not in book_cache:
        result = cursor.execute("SELECT book_id FROM books WHERE book_code = ?", (book_code,)).fetchone()
        if result:
            book_cache[book_code] = result[0]
        else:
            return None
    return book_cache.get(book_code)

def get_chapter_id(book_id, chapter_number):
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

def get_verse_id(chapter_id, verse_number):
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

# Contadores
rejection_reasons = Counter()
rejected_refs = []

with open(FILE_PATH, 'r', encoding='utf-8') as f:
    for line_num, line in enumerate(f, 1):
        result = convert_line(line)
        
        if result and result['text']:
            try:
                ref = result['reference']
                book_chapter, verse_str = ref.rsplit(':', 1)
                book_code, chapter_str = book_chapter.rsplit(' ', 1)
                
                # Aplicar mapeamento
                book_code = BOOK_CODE_MAP.get(book_code, book_code)
                
                chapter_number = int(chapter_str)
                verse_number = int(verse_str)
                
                # Verificar IDs
                book_id = get_book_id(book_code)
                if not book_id:
                    rejection_reasons['book_not_found'] += 1
                    if len(rejected_refs) < 20:
                        rejected_refs.append((ref, 'book_not_found', book_code))
                    continue
                
                chapter_id = get_chapter_id(book_id, chapter_number)
                if not chapter_id:
                    rejection_reasons['chapter_not_found'] += 1
                    if len(rejected_refs) < 20:
                        rejected_refs.append((ref, 'chapter_not_found', f"{book_code} {chapter_number}"))
                    continue
                
                verse_id = get_verse_id(chapter_id, verse_number)
                if not verse_id:
                    rejection_reasons['verse_not_found'] += 1
                    if len(rejected_refs) < 20:
                        rejected_refs.append((ref, 'verse_not_found', f"{book_code} {chapter_number}:{verse_number}"))
                    continue
                
            except Exception as e:
                rejection_reasons[f'error: {str(e)[:30]}'] += 1

conn.close()

print(f"\n❌ MOTIVOS DE REJEIÇÃO:")
for reason, count in rejection_reasons.most_common():
    print(f"   {reason:30s}: {count:5,d} versículos")

print(f"\n📋 PRIMEIRAS 20 REFERÊNCIAS REJEITADAS:")
for ref, reason, detail in rejected_refs[:20]:
    print(f"   {ref:15s} → {reason:20s} ({detail})")

print(f"\n📊 TOTAL REJEITADO: {sum(rejection_reasons.values()):,} versículos")
