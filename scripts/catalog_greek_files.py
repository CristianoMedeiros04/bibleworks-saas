#!/usr/bin/env python3
"""
Script para catalogar todos os arquivos gregos .cat
Identifica: tipo (morfologia/simples), formato, cobertura (AT/NT), linhas
"""

import os
import re
from pathlib import Path

def safe_read_line(filepath):
    """Lê primeira linha com fallback de encoding"""
    encodings = ['utf-8', 'latin-1', 'cp1252', 'iso-8859-1']
    for enc in encodings:
        try:
            with open(filepath, 'r', encoding=enc) as f:
                return f.readline().strip(), enc
        except (UnicodeDecodeError, Exception):
            continue
    return None, None

def detect_morphology_type(filepath):
    """Detecta tipo de morfologia: None, 'standard', 'manuscript', 'bgm'"""
    first_line, enc = safe_read_line(filepath)
    
    if not first_line or ' ' not in first_line:
        return None
    
    parts = first_line.split(' ', 1)
    if len(parts) < 2:
        return None
    
    text = parts[1]
    words = text.split()
    
    # Sem morfologia: não tem @
    if '@' not in text:
        return None
    
    # BGM: palavras duplicadas (par + ímpar)
    if len(words) >= 4:
        # Verificar se posições pares não têm @ e ímpares têm @
        has_even_without = any('@' not in words[i] for i in range(0, min(4, len(words)), 2))
        has_odd_with = any('@' in words[i] for i in range(1, min(4, len(words)), 2))
        if has_even_without and has_odd_with:
            return 'bgm'
    
    # Manuscrito: código morfológico tem +sxxx no final
    if '+s' in text:
        return 'manuscript'
    
    # Padrão: tem @ mas não é BGM nem manuscrito
    return 'standard'

def detect_coverage(filepath):
    """Detecta cobertura: 'OT', 'NT', 'OT+NT'"""
    has_ot = False
    has_nt = False
    
    encodings = ['utf-8', 'latin-1', 'cp1252']
    for enc in encodings:
        try:
            with open(filepath, 'r', encoding=enc) as f:
                for i, line in enumerate(f):
                    if i > 100:
                        break
                    
                    if line.startswith(('Gen ', 'Exo ', 'Lev ', 'Psa ', 'Isa ')):
                        has_ot = True
                    if line.startswith(('Mat ', 'Mar ', 'Luk ', 'Joh ', 'Rom ', 'Rev ')):
                        has_nt = True
            break
        except:
            continue
    
    if has_ot and has_nt:
        return 'OT+NT'
    elif has_ot:
        return 'OT'
    elif has_nt:
        return 'NT'
    else:
        return 'Unknown'

def count_lines(filepath):
    """Conta linhas do arquivo"""
    encodings = ['utf-8', 'latin-1', 'cp1252']
    for enc in encodings:
        try:
            with open(filepath, 'r', encoding=enc) as f:
                return sum(1 for _ in f)
        except:
            continue
    return 0

def catalog_files(base_dir):
    """Cataloga todos os arquivos .cat"""
    catalog = []
    
    for root, dirs, files in os.walk(base_dir):
        for filename in files:
            if not filename.endswith('.cat'):
                continue
            
            filepath = os.path.join(root, filename)
            rel_path = os.path.relpath(filepath, base_dir)
            
            try:
                # Detectar características
                morph_type = detect_morphology_type(filepath)
                coverage = detect_coverage(filepath)
                line_count = count_lines(filepath)
                
                # Extrair código da versão (primeiras letras antes de _)
                code = filename.split('_')[0].replace('-', '')
                
                # Categorizar
                if 'Textos_Críticos' in rel_path or 'Textos_Criticos' in rel_path:
                    category = 'Textos Críticos'
                elif 'Manuscritos' in rel_path:
                    category = 'Manuscritos'
                else:
                    category = 'Outros'
                
                # Subcategoria por morfologia
                if morph_type == 'bgm':
                    subcategory = 'BGM Combinado'
                elif morph_type == 'manuscript':
                    subcategory = 'Manuscrito com Morfologia'
                elif morph_type == 'standard':
                    subcategory = 'Com Morfologia'
                else:
                    subcategory = 'Sem Morfologia'
                
                catalog.append({
                    'code': code,
                    'filename': filename,
                    'path': rel_path,
                    'category': category,
                    'subcategory': subcategory,
                    'morphology': morph_type or 'none',
                    'coverage': coverage,
                    'lines': line_count
                })
            except Exception as e:
                print(f"ERRO ao processar {filename}: {e}")
                continue
    
    return sorted(catalog, key=lambda x: (x['category'], x['subcategory'], x['code']))

def print_catalog(catalog):
    """Imprime catálogo formatado"""
    print(f"{'Código':<15} {'Categoria':<20} {'Subcategoria':<30} {'Cobertura':<10} {'Linhas':<10} {'Arquivo'}")
    print("=" * 150)
    
    for item in catalog:
        print(f"{item['code']:<15} {item['category']:<20} {item['subcategory']:<30} {item['coverage']:<10} {item['lines']:<10} {item['filename']}")

def save_catalog_md(catalog, output_file):
    """Salva catálogo em Markdown"""
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write("# Catálogo de Textos Gregos\n\n")
        f.write(f"**Total de arquivos:** {len(catalog)}\n\n")
        
        # Agrupar por categoria
        categories = {}
        for item in catalog:
            cat = item['category']
            if cat not in categories:
                categories[cat] = []
            categories[cat].append(item)
        
        for cat_name, items in sorted(categories.items()):
            f.write(f"## {cat_name} ({len(items)} arquivos)\n\n")
            
            # Agrupar por subcategoria
            subcategories = {}
            for item in items:
                subcat = item['subcategory']
                if subcat not in subcategories:
                    subcategories[subcat] = []
                subcategories[subcat].append(item)
            
            for subcat_name, subitems in sorted(subcategories.items()):
                f.write(f"### {subcat_name} ({len(subitems)} arquivos)\n\n")
                f.write("| Código | Cobertura | Linhas | Arquivo |\n")
                f.write("|--------|-----------|--------|----------|\n")
                
                for item in subitems:
                    f.write(f"| {item['code']} | {item['coverage']} | {item['lines']:,} | `{item['filename']}` |\n")
                
                f.write("\n")

if __name__ == '__main__':
    base_dir = '/home/ubuntu/upload/Grego'
    catalog = catalog_files(base_dir)
    
    print_catalog(catalog)
    print(f"\n\nTotal: {len(catalog)} arquivos")
    
    output_file = '/home/ubuntu/bibleworks_saas/CATALOGO_TEXTOS_GREGOS.md'
    save_catalog_md(catalog, output_file)
    print(f"\nCatálogo salvo em: {output_file}")
