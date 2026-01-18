#!/usr/bin/env python3
"""
Conversor Universal de Textos Hebraicos BibleWorks
Detecta automaticamente o formato e converte transliteração → Unicode
Suporta: morfologia @, morfologia %, cantilação, simples
"""

import re
import sys
from pathlib import Path

# ============================================================================
# TABELAS DE MAPEAMENTO
# ============================================================================

# Consoantes hebraicas
HEBREW_CONSONANTS = {
    ')': '\u05D0',  # א Alef
    'B': '\u05D1',  # ב Bet
    'G': '\u05D2',  # ג Gimel
    'D': '\u05D3',  # ד Dalet
    'H': '\u05D4',  # ה He
    'W': '\u05D5',  # ו Vav
    'Z': '\u05D6',  # ז Zayin
    'X': '\u05D7',  # ח Chet
    '+': '\u05D8',  # ט Tet
    'Y': '\u05D9',  # י Yod
    'K': '\u05DB',  # כ Kaf
    'L': '\u05DC',  # ל Lamed
    'M': '\u05DE',  # מ Mem
    'N': '\u05E0',  # נ Nun
    'S': '\u05E1',  # ס Samekh
    '(': '\u05E2',  # ע Ayin
    'P': '\u05E4',  # פ Pe
    'C': '\u05E6',  # צ Tsadi
    'Q': '\u05E7',  # ק Qof
    'R': '\u05E8',  # ר Resh
    '$': '\u05E9',  # ש Shin
    'T': '\u05EA',  # ת Tav
}

# Formas finais
HEBREW_FINALS = {
    'K:': '\u05DA',  # ך Kaf final
    'M:': '\u05DD',  # ם Mem final
    'N:': '\u05DF',  # ן Nun final
    'P:': '\u05E3',  # ף Pe final
    'C:': '\u05E5',  # ץ Tsadi final
}

# Vogais
HEBREW_VOWELS = {
    'A': '\u05B7',  # ַ Patach
    'F': '\u05B8',  # ָ Qamats
    'E': '\u05B6',  # ֶ Segol
    '"': '\u05B5',  # ֵ Tsere
    'I': '\u05B4',  # ִ Hiriq
    'O': '\u05B9',  # ֹ Holam
    'U': '\u05BB',  # ֻ Qubuts
}

# Sheva e hatafim
HEBREW_SHEVA = {
    ':': '\u05B0',  # ְ Sheva
}

# Dagesh
HEBREW_DAGESH = {
    '.': '\u05BC',  # ּ Dagesh/Mappiq
}

# ============================================================================
# FUNÇÕES DE DETECÇÃO
# ============================================================================

def detect_format(line):
    """Detecta o formato da linha"""
    if not line or len(line) < 10:
        return "EMPTY"
    
    # Verificar morfologia @
    if re.search(r'@[a-zA-Z]{2}', line):
        return "MORPH_AT"
    
    # Verificar morfologia %
    if re.search(r'%[a-zA-Z]{2}', line):
        return "MORPH_PERCENT"
    
    # Verificar cantilação (números)
    if re.search(r'\d{2}', line):
        return "CANTILLATION"
    
    # Simples
    if any(c in line for c in [')', '(', '.', ':', '_']):
        return "SIMPLE"
    
    return "UNKNOWN"

# ============================================================================
# FUNÇÕES DE CONVERSÃO
# ============================================================================

def convert_word(word):
    """
    Converte uma palavra transliterada para Unicode hebraico
    Remove números de cantilação
    """
    # Remover números (cantilação)
    word = re.sub(r'\d+', '', word)
    
    result = []
    i = 0
    
    while i < len(word):
        # Verificar combinações de 2 caracteres (letras finais)
        if i + 1 < len(word):
            two_char = word[i:i+2]
            if two_char in HEBREW_FINALS:
                result.append(HEBREW_FINALS[two_char])
                i += 2
                continue
        
        char = word[i]
        
        # Ignorar separadores (exceto _ que pode fazer parte da palavra)
        if char in ['-', '#']:
            i += 1
            continue
        
        # Underscore: ignorar apenas se não estiver entre letras
        if char == '_':
            i += 1
            continue
        
        # Consoantes
        if char in HEBREW_CONSONANTS:
            result.append(HEBREW_CONSONANTS[char])
        # Vogais
        elif char in HEBREW_VOWELS:
            result.append(HEBREW_VOWELS[char])
        # Sheva
        elif char in HEBREW_SHEVA:
            result.append(HEBREW_SHEVA[char])
        # Dagesh
        elif char in HEBREW_DAGESH:
            result.append(HEBREW_DAGESH[char])
        else:
            # Caractere desconhecido - ignorar
            pass
        
        i += 1
    
    return ''.join(result)

def parse_morphology_at(word_with_morph):
    """
    Parse palavra com morfologia @
    Retorna: (palavra_unicode, lema, código_morfológico)
    """
    if '@' not in word_with_morph:
        return (convert_word(word_with_morph), None, None)
    
    # Separar todas as ocorrências de palavra@morph
    # Exemplo: B.:@Pp+...._R")$IYT@ncfsa+... → duas palavras
    segments = []
    current = ''
    
    for char in word_with_morph:
        if char == '@':
            if current:
                segments.append(current)
                current = '@'
        else:
            current += char
    
    if current:
        segments.append(current)
    
    # Processar cada segmento
    words = []
    i = 0
    while i < len(segments):
        if i + 1 < len(segments) and segments[i+1].startswith('@'):
            word_translit = segments[i]
            morph_code = segments[i+1][1:]  # Remover @
            word_unicode = convert_word(word_translit)
            words.append((word_unicode, word_unicode, morph_code))
            i += 2
        else:
            word_unicode = convert_word(segments[i])
            words.append((word_unicode, None, None))
            i += 1
    
    # Se múltiplas palavras, retornar apenas a primeira (simplificado)
    return words[0] if words else (None, None, None)

def parse_morphology_percent(word_with_morph):
    """
    Parse palavra com morfologia %
    Retorna: (palavra_unicode, lema, código_morfológico)
    """
    if '%' not in word_with_morph:
        return (convert_word(word_with_morph), None, None)
    
    # Separar palavra%morph
    parts = word_with_morph.split('%', 1)
    word_translit = parts[0]
    morph_code = parts[1] if len(parts) > 1 else None
    
    word_unicode = convert_word(word_translit)
    lema = word_unicode
    
    return (word_unicode, lema, morph_code)

# ============================================================================
# FUNÇÃO PRINCIPAL DE CONVERSÃO
# ============================================================================

def convert_line(line):
    """
    Converte uma linha completa
    Retorna: {
        'reference': 'Gen 1:1',
        'text': 'בְּרֵאשִׁית בָּרָא אֱלֹהִים',
        'morphology': [
            {'word': 'בְּרֵאשִׁית', 'lema': 'רֵאשִׁית', 'morph': 'ncfsa+...'},
            ...
        ]
    }
    """
    line = line.strip()
    if not line:
        return None
    
    parts = line.split()
    if len(parts) < 3:
        return None
    
    # Referência (primeiros 2 elementos)
    reference = f"{parts[0]} {parts[1]}"
    
    # Detectar formato
    fmt = detect_format(line)
    
    # Processar palavras
    words_unicode = []
    morphology = []
    
    for word_part in parts[2:]:
        if fmt == "MORPH_AT":
            word_unicode, lema, morph_code = parse_morphology_at(word_part)
            words_unicode.append(word_unicode)
            if morph_code:
                morphology.append({
                    'word': word_unicode,
                    'lema': lema,
                    'morph': morph_code
                })
        
        elif fmt == "MORPH_PERCENT":
            word_unicode, lema, morph_code = parse_morphology_percent(word_part)
            words_unicode.append(word_unicode)
            if morph_code:
                morphology.append({
                    'word': word_unicode,
                    'lema': lema,
                    'morph': morph_code
                })
        
        else:  # CANTILLATION ou SIMPLE
            word_unicode = convert_word(word_part)
            if word_unicode:  # Ignorar vazios
                words_unicode.append(word_unicode)
    
    text = ' '.join(words_unicode)
    
    return {
        'reference': reference,
        'text': text,
        'morphology': morphology if morphology else None
    }

# ============================================================================
# FUNÇÃO DE CONVERSÃO DE ARQUIVO
# ============================================================================

def convert_file(input_path, output_path=None):
    """
    Converte um arquivo completo
    Retorna lista de versículos convertidos
    """
    input_path = Path(input_path)
    
    if not input_path.exists():
        raise FileNotFoundError(f"Arquivo não encontrado: {input_path}")
    
    results = []
    
    with open(input_path, 'r', encoding='utf-8', errors='ignore') as f:
        for line_num, line in enumerate(f, 1):
            try:
                converted = convert_line(line)
                if converted:
                    results.append(converted)
            except Exception as e:
                print(f"Erro na linha {line_num}: {e}", file=sys.stderr)
    
    # Salvar em arquivo se especificado
    if output_path:
        output_path = Path(output_path)
        with open(output_path, 'w', encoding='utf-8') as f:
            for item in results:
                f.write(f"{item['reference']} {item['text']}\n")
    
    return results

# ============================================================================
# TESTES
# ============================================================================

if __name__ == "__main__":
    # Testes unitários
    test_lines = [
        # Morfologia @
        'Gen 1:1 B.:@Pp+SxxxExHxNxxRx_R")$IYT@ncfsa+SxxxExHxNxxRx BR)@vqp3ms+SxxxxJxCxAxExHxNxxRx',
        
        # Morfologia %
        'Gen 1:1 B%Ppp+S-------V0ExHx+Rx_QDMYN%Pd+S-------V0ExHx+Rx BRY%vN+S-------V0ExHx+Rx',
        
        # Cantilação
        'Gen 1:1 B.:_R")$I73YT B.FRF74) ):ELOHI92YM',
        
        # Simples
        'Mat 1:1 S"PER T.OWL:DOT Y"$W.(A HAM.F$IYXA',
    ]
    
    print("="*80)
    print("TESTES DE CONVERSÃO")
    print("="*80)
    
    for line in test_lines:
        result = convert_line(line)
        if result:
            print(f"\nEntrada:  {line[:60]}...")
            print(f"Saída:    {result['reference']} {result['text']}")
            if result['morphology']:
                print(f"Morfologia: {len(result['morphology'])} palavras")
                print(f"  Exemplo: {result['morphology'][0]}")
