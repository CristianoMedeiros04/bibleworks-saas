#!/usr/bin/env python3
"""
Análise Completa e Rigorosa de 36 Arquivos Hebraicos BibleWorks
Mapeia TODAS as estruturas, codificações e formatos
"""

import os
import re
from pathlib import Path
from collections import defaultdict

base_dir = Path("/home/ubuntu/upload/Hebraico_new/Hebraico")

def detect_encoding_type(line):
    """Detecta o tipo de codificação da linha"""
    if not line or len(line) < 10:
        return "EMPTY"
    
    # Verificar se tem Unicode hebraico (U+0590 a U+05FF)
    has_hebrew_unicode = any('\u0590' <= c <= '\u05FF' for c in line)
    if has_hebrew_unicode:
        return "UNICODE_HEBREW"
    
    # Verificar se tem Unicode siríaco (U+0700 a U+074F)
    has_syriac_unicode = any('\u0700' <= c <= '\u074F' for c in line)
    if has_syriac_unicode:
        return "UNICODE_SYRIAC"
    
    # Verificar se tem morfologia com @
    has_at_morph = bool(re.search(r'@[a-zA-Z]{2}', line))
    
    # Verificar se tem morfologia com %
    has_percent_morph = bool(re.search(r'%[a-zA-Z]{2}', line))
    
    # Verificar se tem números de cantilação (00-99)
    has_cantillation = bool(re.search(r'\d{2}', line))
    
    # Verificar caracteres especiais de transliteração
    has_translit_chars = any(c in line for c in [')', '(', '.', ':', '_'])
    
    if has_at_morph:
        return "TRANSLIT_MORPH_AT"
    elif has_percent_morph:
        return "TRANSLIT_MORPH_PERCENT"
    elif has_cantillation and has_translit_chars:
        return "TRANSLIT_CANTILLATION"
    elif has_translit_chars:
        return "TRANSLIT_SIMPLE"
    else:
        return "UNKNOWN"

def analyze_morphology_structure(line, morph_char):
    """Analisa estrutura do código morfológico"""
    pattern = rf'(\S+){morph_char}([^\s]+)'
    matches = re.findall(pattern, line)
    
    if not matches:
        return None
    
    # Pegar primeiro match para análise
    word, morph_code = matches[0]
    
    return {
        "word": word,
        "morph_code": morph_code,
        "morph_length": len(morph_code),
        "morph_pattern": re.sub(r'[a-zA-Z]', 'L', re.sub(r'\d', 'N', re.sub(r'[+-]', 'S', morph_code)))
    }

def analyze_file(filepath):
    """Análise completa de um arquivo"""
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            lines = [f.readline().strip() for _ in range(10)]
        
        line_count = sum(1 for _ in open(filepath, 'r', encoding='utf-8', errors='ignore'))
        
        # Analisar primeiras linhas não vazias
        valid_lines = [l for l in lines if l and not l.startswith('Sir') or ' ' in l]
        
        if not valid_lines:
            return {
                "filename": filepath.name,
                "lines": line_count,
                "encoding": "EMPTY",
                "first_line": lines[0] if lines else "",
                "morph_structure": None,
                "sample_words": []
            }
        
        first_valid = valid_lines[0]
        encoding = detect_encoding_type(first_valid)
        
        # Analisar morfologia se presente
        morph_structure = None
        if encoding == "TRANSLIT_MORPH_AT":
            morph_structure = analyze_morphology_structure(first_valid, '@')
        elif encoding == "TRANSLIT_MORPH_PERCENT":
            morph_structure = analyze_morphology_structure(first_valid, '%')
        
        # Extrair palavras de amostra (primeiras 5 palavras)
        parts = first_valid.split()
        sample_words = []
        if len(parts) >= 3:  # Pular referência
            words = parts[2:7]  # Pegar 5 palavras
            sample_words = words
        
        return {
            "filename": filepath.name,
            "lines": line_count,
            "encoding": encoding,
            "first_line": first_valid[:150],
            "morph_structure": morph_structure,
            "sample_words": sample_words
        }
    
    except Exception as e:
        return {
            "filename": filepath.name,
            "lines": 0,
            "encoding": "ERROR",
            "first_line": str(e),
            "morph_structure": None,
            "sample_words": []
        }

# Analisar todos os arquivos
files = sorted(base_dir.glob("*.cat"))
results = []

print("="*120)
print("ANÁLISE COMPLETA - 36 ARQUIVOS HEBRAICOS")
print("="*120)
print()

for f in files:
    result = analyze_file(f)
    results.append(result)

# Agrupar por tipo de codificação
by_encoding = defaultdict(list)
for r in results:
    by_encoding[r["encoding"]].append(r)

# Relatório por tipo
for encoding, items in sorted(by_encoding.items()):
    print(f"\n{'='*120}")
    print(f"📁 TIPO: {encoding} ({len(items)} arquivos)")
    print('='*120)
    
    for item in items:
        print(f"\n📄 {item['filename']}")
        print(f"   Linhas: {item['lines']:,}")
        print(f"   Primeira linha: {item['first_line'][:100]}")
        
        if item['morph_structure']:
            ms = item['morph_structure']
            print(f"   Morfologia: {ms['word']}@{ms['morph_code']}")
            print(f"   Padrão: {ms['morph_pattern']} (tamanho: {ms['morph_length']})")
        
        if item['sample_words']:
            print(f"   Amostra: {' '.join(item['sample_words'][:3])}")

# Estatísticas finais
print(f"\n{'='*120}")
print("ESTATÍSTICAS FINAIS")
print('='*120)
print(f"Total de arquivos: {len(results)}")
print(f"Total de linhas: {sum(r['lines'] for r in results):,}")
print()
print("Distribuição por tipo:")
for encoding, items in sorted(by_encoding.items()):
    total_lines = sum(i['lines'] for i in items)
    print(f"  {encoding:30} {len(items):3} arquivos  {total_lines:8,} linhas")
