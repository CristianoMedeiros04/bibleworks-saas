#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Diagnóstico detalhado de falhas na importação dos Targumim
"""

import sys
from pathlib import Path
from collections import Counter

sys.path.append(str(Path(__file__).parent))
from hebrew_converter_v2 import convert_line

# Mapeamento de códigos
BOOK_CODE_MAP = {
    'Esr': 'Ezr',
    'Ess': 'Est',
    'Law': 'Lam',
    'Lay': 'Lam',
}

file_path = Path("/home/ubuntu/upload/Hebraico_new/Hebraico/tam targumim (aramaic ot) (morphology).cat")

print("="*80)
print("DIAGNÓSTICO DE FALHAS - TAM (Targumim Aramaico)")
print("="*80)

success_books = Counter()
failed_books = Counter()
failed_reasons = Counter()

with open(file_path, 'r', encoding='utf-8') as f:
    for line_num, line in enumerate(f, 1):
        result = convert_line(line)
        
        if result and result['text']:
            try:
                ref = result['reference']
                book_chapter, verse_str = ref.rsplit(':', 1)
                book_code, chapter_str = book_chapter.rsplit(' ', 1)
                
                # Aplicar mapeamento
                original_code = book_code
                book_code = BOOK_CODE_MAP.get(book_code, book_code)
                
                success_books[book_code] += 1
                
            except Exception as e:
                failed_books['PARSE_ERROR'] += 1
                failed_reasons[str(e)] += 1
        else:
            failed_books['CONVERSION_ERROR'] += 1
            failed_reasons['convert_line returned None or empty text'] += 1

print(f"\n✅ LIVROS COM SUCESSO ({sum(success_books.values())} versículos):")
for book, count in sorted(success_books.items()):
    print(f"   {book:6s}: {count:5,d} versículos")

print(f"\n❌ FALHAS ({sum(failed_books.values())} versículos):")
for reason, count in sorted(failed_books.items()):
    print(f"   {reason:20s}: {count:5,d} versículos")

print(f"\n🔍 DETALHES DAS FALHAS:")
for reason, count in failed_reasons.most_common(10):
    print(f"   {count:5,d}x: {reason[:70]}")

# Analisar primeiras 10 linhas que falharam
print(f"\n📋 PRIMEIRAS 10 LINHAS QUE FALHARAM:")
with open(file_path, 'r', encoding='utf-8') as f:
    failed_count = 0
    for line_num, line in enumerate(f, 1):
        result = convert_line(line)
        if not result or not result['text']:
            failed_count += 1
            if failed_count <= 10:
                print(f"\n   Linha {line_num}:")
                print(f"   Input: {line[:100]}...")
                print(f"   Result: {result}")
            if failed_count == 10:
                break
