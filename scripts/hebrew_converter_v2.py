#!/usr/bin/env python3
"""
Conversor Hebraico V2 - Parser Correto para Estrutura Complexa
Trata palavras compostas: B.:@Pp+..._R")$IYT@ncfsa+...
"""

import re
import sys
from pathlib import Path

# Mapeamento de caracteres
HEBREW_MAP = {
    ')': '\u05D0', 'B': '\u05D1', 'G': '\u05D2', 'D': '\u05D3',
    'H': '\u05D4', 'W': '\u05D5', 'Z': '\u05D6', 'X': '\u05D7',
    '+': '\u05D8', 'Y': '\u05D9', 'K': '\u05DB', 'L': '\u05DC',
    'M': '\u05DE', 'N': '\u05E0', 'S': '\u05E1', '(': '\u05E2',
    'P': '\u05E4', 'C': '\u05E6', 'Q': '\u05E7', 'R': '\u05E8',
    '$': '\u05E9', 'T': '\u05EA',
    # Vogais
    'A': '\u05B7', 'F': '\u05B8', 'E': '\u05B6', '"': '\u05B5',
    'I': '\u05B4', 'O': '\u05B9', 'U': '\u05BB',
    # Sheva e dagesh
    ':': '\u05B0', '.': '\u05BC',
}

# Formas finais
FINALS = {'K:': '\u05DA', 'M:': '\u05DD', 'N:': '\u05DF', 'P:': '\u05E3', 'C:': '\u05E5'}

def convert_word_simple(translit):
    """Converte transliteração simples para Unicode"""
    # Remover números
    translit = re.sub(r'\d+', '', translit)
    
    result = []
    i = 0
    while i < len(translit):
        # Verificar formas finais (2 caracteres)
        if i + 1 < len(translit):
            two = translit[i:i+2]
            if two in FINALS:
                result.append(FINALS[two])
                i += 2
                continue
        
        char = translit[i]
        
        # Ignorar separadores
        if char in ['_', '-', '#']:
            i += 1
            continue
        
        # Mapear caractere
        if char in HEBREW_MAP:
            result.append(HEBREW_MAP[char])
        
        i += 1
    
    return ''.join(result)

def parse_compound_word(compound):
    """
    Parse palavra composta com morfologia
    Exemplo: B.:@Pp+SxxxExHxNxxRx_R")$IYT@ncfsa+SxxxExHxNxxRx
    Retorna: lista de (palavra_unicode, lema, morfologia)
    """
    # Separar por _ (palavras dentro da construção)
    parts = compound.split('_')
    
    words = []
    for part in parts:
        if '@' in part:
            # Separar palavra e morfologia
            word_translit, morph = part.split('@', 1)
            word_unicode = convert_word_simple(word_translit)
            words.append((word_unicode, word_unicode, morph))
        else:
            # Palavra sem morfologia
            word_unicode = convert_word_simple(part)
            if word_unicode:
                words.append((word_unicode, None, None))
    
    return words

def parse_compound_word_percent(compound):
    """
    Parse palavra composta com morfologia %
    Exemplo: B%Ppp+S-------V0ExHx+Rx_QDMYN%Pd+S-------V0ExHx+Rx
    """
    parts = compound.split('_')
    
    words = []
    for part in parts:
        if '%' in part:
            word_translit, morph = part.split('%', 1)
            word_unicode = convert_word_simple(word_translit)
            words.append((word_unicode, word_unicode, morph))
        else:
            word_unicode = convert_word_simple(part)
            if word_unicode:
                words.append((word_unicode, None, None))
    
    return words

def detect_format(line):
    """Detecta formato da linha"""
    if '@' in line and any(c.isalpha() for c in line.split('@')[1][:3] if '@' in line):
        return "MORPH_AT"
    if '%' in line and any(c.isalpha() for c in line.split('%')[1][:3] if '%' in line):
        return "MORPH_PERCENT"
    if re.search(r'\d{2}', line):
        return "CANTILLATION"
    return "SIMPLE"

def convert_line(line):
    """
    Converte linha completa
    Retorna: {
        'reference': 'Gen 1:1',
        'text': 'בְּרֵאשִׁית בָּרָא אֱלֹהִים',
        'morphology': [...]
    }
    """
    line = line.strip()
    if not line:
        return None
    
    parts = line.split()
    if len(parts) < 3:
        return None
    
    # Referência
    reference = f"{parts[0]} {parts[1]}"
    
    # Detectar formato
    fmt = detect_format(line)
    
    # Processar palavras
    all_words = []
    morphology = []
    
    for compound in parts[2:]:
        if fmt == "MORPH_AT":
            words = parse_compound_word(compound)
        elif fmt == "MORPH_PERCENT":
            words = parse_compound_word_percent(compound)
        else:
            # CANTILLATION ou SIMPLE
            word_unicode = convert_word_simple(compound)
            words = [(word_unicode, None, None)] if word_unicode else []
        
        # Juntar palavras compostas (sem espaço)
        compound_text = ''.join([w[0] for w in words if w[0]])
        if compound_text:
            all_words.append(compound_text)
        
        # Adicionar morfologia de cada parte
        for word_unicode, lema, morph in words:
            if morph:
                morphology.append({
                    'word': word_unicode,
                    'lema': lema,
                    'morph': morph
                })
    
    text = ' '.join(all_words)
    
    return {
        'reference': reference,
        'text': text,
        'morphology': morphology if morphology else None
    }

def convert_file(input_path):
    """Converte arquivo completo"""
    results = []
    
    with open(input_path, 'r', encoding='utf-8', errors='ignore') as f:
        for line_num, line in enumerate(f, 1):
            try:
                converted = convert_line(line)
                if converted:
                    results.append(converted)
            except Exception as e:
                print(f"Erro linha {line_num}: {e}", file=sys.stderr)
    
    return results

# TESTES
if __name__ == "__main__":
    test_lines = [
        'Gen 1:1 B.:@Pp+SxxxExHxNxxRx_R")$IYT@ncfsa+SxxxExHxNxxRx BR)@vqp3ms+SxxxxJxCxAxExHaNxxRx ):ELOHIYM@ncmpa+SxxxExHxNxxRx',
        'Gen 1:1 B%Ppp+S-------V0ExHx+Rx_QDMYN%Pd+S-------V0ExHx+Rx BRY%vN+S-------V0ExHx+Rx',
        'Gen 1:1 B.:_R")$I73YT B.FRF74) ):ELOHI92YM',
    ]
    
    print("="*80)
    print("TESTES DE CONVERSÃO V2")
    print("="*80)
    
    for line in test_lines:
        result = convert_line(line)
        if result:
            print(f"\nReferência: {result['reference']}")
            print(f"Texto:      {result['text']}")
            if result['morphology']:
                print(f"Morfologia: {len(result['morphology'])} palavras")
                for m in result['morphology'][:3]:
                    print(f"  - {m['word']} → {m['morph'][:20]}...")
