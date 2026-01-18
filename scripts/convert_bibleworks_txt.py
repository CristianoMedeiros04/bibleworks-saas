#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Conversor de textos BibleWorks TXT para Unicode limpo
Remove códigos morfológicos e preserva apenas texto hebraico/grego puro
"""

import re
import json
import sys
from pathlib import Path

def clean_bibleworks_text(text):
    """
    Remove códigos morfológicos do formato BibleWorks
    Mantém apenas caracteres hebraicos/gregos e pontuação
    """
    # Remover códigos numéricos (ex: 57, 17, 37, etc.)
    text = re.sub(r'\d+', '', text)
    
    # Remover caracteres de controle e espaços extras
    text = re.sub(r'\s+', ' ', text)
    text = text.strip()
    
    return text

def parse_bibleworks_file(filepath):
    """
    Parse arquivo TXT do BibleWorks
    Retorna lista de dicionários {reference, text}
    """
    verses = []
    
    with open(filepath, 'r', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            
            # Formato: "Gen 1:1 <texto hebraico>"
            parts = line.split(' ', 1)
            if len(parts) != 2:
                continue
            
            reference = parts[0]
            raw_text = parts[1]
            
            # Limpar texto
            clean_text = clean_bibleworks_text(raw_text)
            
            verses.append({
                'reference': reference,
                'text': clean_text
            })
    
    return verses

def convert_to_json(txt_filepath, output_filepath):
    """
    Converte arquivo TXT do BibleWorks para JSON
    """
    print(f"Convertendo: {txt_filepath}")
    verses = parse_bibleworks_file(txt_filepath)
    
    # Criar estrutura JSON
    data = {
        'source': 'BibleWorks TXT',
        'version': Path(txt_filepath).stem.upper(),
        'total_verses': len(verses),
        'verses': verses
    }
    
    # Salvar JSON
    with open(output_filepath, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    
    print(f"✅ Convertido: {len(verses)} versículos")
    print(f"   Salvo em: {output_filepath}")
    
    # Mostrar amostra
    if verses:
        print(f"\n📖 Amostra (primeiro versículo):")
        print(f"   {verses[0]['reference']}: {verses[0]['text'][:80]}...")
    
    return data

if __name__ == '__main__':
    if len(sys.argv) < 2:
        print("Uso: python3 convert_bibleworks_txt.py <arquivo.txt> [output.json]")
        sys.exit(1)
    
    txt_file = sys.argv[1]
    output_file = sys.argv[2] if len(sys.argv) > 2 else txt_file.replace('.txt', '_converted.json')
    
    convert_to_json(txt_file, output_file)
