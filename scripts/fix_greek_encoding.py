#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Conversor para corrigir encoding grego do BibleWorks
Reverte deslocamento de 1 posição e recompõe diacríticos
"""

import re
import unicodedata

# Mapeamento de diacríticos separados para combinados
DIACRITIC_MAP = {
    '.': '\u0313',  # Espírito brando (psili)
    '`': '\u0300',  # Acento grave
    "'": '\u0301',  # Acento agudo  
    '^': '\u0302',  # Circunflexo
    ',': '\u0345',  # Iota subscrito
    '·': '\u0301',  # Ponto médio → acento agudo (contexto)
}

# Mapeamento de substituições diretas conhecidas
CHAR_SUBSTITUTIONS = {
    'ξ': 'χ',  # Xi → Chi (comum em Χριστός)
    'Ξ': 'Χ',  # Xi maiúsculo → Chi maiúsculo
    'σ': 'ς',  # Sigma normal → Sigma final (em final de palavra)
    'β': 'υ',  # Beta → Upsilon (em alguns contextos como Δαυίδ)
}

def shift_left_one(text):
    """
    Reverte deslocamento de 1 posição à direita
    (equivale a deslocar 1 posição à esquerda)
    """
    if not text:
        return text
    
    # Deslocar todos os caracteres 1 posição à esquerda
    return text[1:] + text[0]

def combine_diacritics(text):
    """
    Recompõe diacríticos separados com suas letras base
    """
    result = []
    i = 0
    
    while i < len(text):
        char = text[i]
        
        # Verificar se próximo caractere é diacrítico
        if i + 1 < len(text):
            next_char = text[i + 1]
            
            if next_char in DIACRITIC_MAP:
                # Combinar letra com diacrítico
                diacritic = DIACRITIC_MAP[next_char]
                combined = char + diacritic
                # Normalizar para forma composta
                normalized = unicodedata.normalize('NFC', combined)
                result.append(normalized)
                i += 2
                continue
        
        result.append(char)
        i += 1
    
    return ''.join(result)

def fix_sigma_final(text):
    """
    Corrige sigma final (ς) no final de palavras
    """
    # Substituir σ por ς no final de palavras
    text = re.sub(r'σ(\s|[,.:;!?]|$)', r'ς\1', text)
    return text

def apply_known_substitutions(text):
    """
    Aplica substituições conhecidas (Xi→Chi, etc.)
    """
    for old, new in CHAR_SUBSTITUTIONS.items():
        text = text.replace(old, new)
    return text

def fix_greek_text(corrupted_text):
    """
    Pipeline completo de correção
    """
    # 1. Reverter deslocamento
    text = shift_left_one(corrupted_text)
    
    # 2. Recompor diacríticos
    text = combine_diacritics(text)
    
    # 3. Aplicar substituições conhecidas
    text = apply_known_substitutions(text)
    
    # 4. Corrigir sigma final
    text = fix_sigma_final(text)
    
    return text

def test_converter():
    """
    Testa o conversor com exemplos conhecidos
    """
    tests = [
        {
            'corrupted': 'Ι.ησου^',
            'expected': 'Ἰησοῦ',
            'name': 'Jesus'
        },
        {
            'corrupted': 'Ξριστου^,',
            'expected': 'Χριστοῦ',
            'name': 'Cristo'
        },
        {
            'corrupted': 'Α.βραᾶμ',
            'expected': 'Ἀβραάμ',
            'name': 'Abraão'
        }
    ]
    
    print("="*80)
    print("TESTE DO CONVERSOR")
    print("="*80)
    
    for test in tests:
        result = fix_greek_text(test['corrupted'])
        match = "✅" if result == test['expected'] else "❌"
        
        print(f"\n{match} {test['name']}")
        print(f"  Corrompido: {test['corrupted']}")
        print(f"  Esperado:   {test['expected']}")
        print(f"  Resultado:  {result}")
        
        if result != test['expected']:
            print(f"  Diferença:")
            for i, (e, r) in enumerate(zip(test['expected'], result)):
                if e != r:
                    print(f"    Pos {i}: '{e}' (U+{ord(e):04X}) vs '{r}' (U+{ord(r):04X})")

if __name__ == '__main__':
    test_converter()
