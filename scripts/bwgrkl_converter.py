#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Conversor de fonte BibleWorks Greek (Bwgrkl) para Unicode grego.
A fonte Bwgrkl usa um mapeamento proprietário onde caracteres ASCII são exibidos como grego.

Baseado em análise de arquivos HTML do Metzger's Textual Commentary.
Padrão identificado: V = smooth breathing, ^ = rough breathing, , = acento agudo
"""

# Mapeamento completo Bwgrkl → Unicode grego
BWGRKL_TO_UNICODE = {
    # Letras maiúsculas básicas
    'A': 'Α', 'B': 'Β', 'G': 'Γ', 'D': 'Δ', 'E': 'Ε', 'Z': 'Ζ', 'H': 'Η', 'Q': 'Θ',
    'I': 'Ι', 'K': 'Κ', 'L': 'Λ', 'M': 'Μ', 'N': 'Ν', 'X': 'Ξ', 'O': 'Ο', 'P': 'Π',
    'R': 'Ρ', 'S': 'Σ', 'T': 'Τ', 'U': 'Υ', 'F': 'Φ', 'C': 'Χ', 'Y': 'Ψ', 'W': 'Ω',
    
    # Letras minúsculas básicas
    'a': 'α', 'b': 'β', 'g': 'γ', 'd': 'δ', 'e': 'ε', 'z': 'ζ', 'h': 'η', 'q': 'θ',
    'i': 'ι', 'k': 'κ', 'l': 'λ', 'm': 'μ', 'n': 'ν', 'x': 'ξ', 'o': 'ο', 'p': 'π',
    'r': 'ρ', 's': 'σ', 't': 'τ', 'u': 'υ', 'f': 'φ', 'c': 'χ', 'y': 'ψ', 'w': 'ω',
    'j': 'ς',  # sigma final
    
    # Vogais com smooth breathing (V + vogal)
    'VA': 'Ἀ', 'VE': 'Ἐ', 'VH': 'Ἠ', 'VI': 'Ἰ', 'VO': 'Ὀ', 'VW': 'Ὠ',
    'Va': 'ἀ', 'Ve': 'ἐ', 'Vh': 'ἠ', 'Vi': 'ἰ', 'Vo': 'ὀ', 'Vu': 'ὐ', 'Vw': 'ὠ',
    
    # Variante: 'ev' também representa epsilon com smooth breathing
    'ev': 'ἐ',
    
    # Vogais com rough breathing (^ + vogal)
    '^A': 'Ἁ', '^E': 'Ἑ', '^H': 'Ἡ', '^I': 'Ἱ', '^O': 'Ὁ', '^U': 'Ὑ', '^W': 'Ὡ',
    '^a': 'ἁ', '^e': 'ἑ', '^h': 'ἡ', '^i': 'ἱ', '^o': 'ὁ', '^u': 'ὑ', '^w': 'ὡ',
    '^r': 'ῥ', '^R': 'Ῥ',
    
    # Acento agudo (vírgula após a letra)
    'a,': 'ά', 'e,': 'έ', 'h,': 'ή', 'i,': 'ί', 'o,': 'ό', 'u,': 'ύ', 'w,': 'ώ',
    'A,': 'Ά', 'E,': 'Έ', 'H,': 'Ή', 'I,': 'Ί', 'O,': 'Ό', 'U,': 'Ύ', 'W,': 'Ώ',
    
    # Acento grave (` após a letra)
    'a`': 'ὰ', 'e`': 'ὲ', 'h`': 'ὴ', 'i`': 'ὶ', 'o`': 'ὸ', 'u`': 'ὺ', 'w`': 'ὼ',
    
    # Acento circunflexo (/ após a letra - padrão Bwgrkl)
    'a/': 'ᾶ', 'h/': 'ῆ', 'i/': 'ῖ', 'u/': 'ῦ', 'w/': 'ῶ',
    
    # Iota subscript (| após a letra)
    'a|': 'ᾳ', 'h|': 'ῃ', 'w|': 'ῳ',
    'A|': 'ᾼ', 'H|': 'ῌ', 'W|': 'ῼ',
    
    # Diérese (+ após a letra)
    'i+': 'ϊ', 'u+': 'ϋ',
    
    # Combinações complexas: breathing + acento agudo
    'Va,': 'ἄ', 'Ve,': 'ἔ', 'Vh,': 'ἤ', 'Vi,': 'ἴ', 'Vo,': 'ὄ', 'Vu,': 'ὔ', 'Vw,': 'ὤ',
    'VA,': 'Ἄ', 'VE,': 'Ἔ', 'VH,': 'Ἤ', 'VI,': 'Ἴ', 'VO,': 'Ὄ', 'VW,': 'Ὤ',
    
    '^a,': 'ἅ', '^e,': 'ἕ', '^h,': 'ἥ', '^i,': 'ἵ', '^o,': 'ὅ', '^u,': 'ὕ', '^w,': 'ὥ',
    '^A,': 'Ἅ', '^E,': 'Ἕ', '^H,': 'Ἥ', '^I,': 'Ἵ', '^O,': 'Ὅ', '^U,': 'Ὕ', '^W,': 'Ὥ',
    
    # Combinações complexas: breathing + acento grave
    'Va`': 'ἂ', 'Ve`': 'ἒ', 'Vh`': 'ἢ', 'Vi`': 'ἲ', 'Vo`': 'ὂ', 'Vu`': 'ὒ', 'Vw`': 'ὢ',
    '^a`': 'ἃ', '^e`': 'ἓ', '^h`': 'ἣ', '^i`': 'ἳ', '^o`': 'ὃ', '^u`': 'ὓ', '^w`': 'ὣ',
    
    # Combinações complexas: breathing + circunflexo
    'Va/': 'ἆ', 'Vh/': 'ἦ', 'Vi/': 'ἶ', 'Vu/': 'ὖ', 'Vw/': 'ὦ',
    '^a/': 'ἇ', '^h/': 'ἧ', '^i/': 'ἷ', '^u/': 'ὗ', '^w/': 'ὧ',
    
    # Combinações com iota subscript
    'Va|': 'ᾀ', 'Vh|': 'ᾐ', 'Vw|': 'ᾠ',
    '^a|': 'ᾁ', '^h|': 'ᾑ', '^w|': 'ᾡ',
    
    'Va,|': 'ᾄ', 'Vh,|': 'ᾔ', 'Vw,|': 'ᾤ',
    '^a,|': 'ᾅ', '^h,|': 'ᾕ', '^w,|': 'ᾥ',
    
    'Va/|': 'ᾆ', 'Vh/|': 'ᾖ', 'Vw/|': 'ᾦ',
    '^a/|': 'ᾇ', '^h/|': 'ᾗ', '^w/|': 'ᾧ',
    
    # Pontuação
    '.': '.', ',': ',', ';': '·', ':': ':', '?': ';',  # ponto e vírgula grego
    "'": '᾿',  # apostrophe/koronis
    '(': '(', ')': ')', '[': '[', ']': ']',
    
    # Números e espaços
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
    '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
    ' ': ' ', '\n': '\n', '\t': '\t',
}

def convert_bwgrkl_to_unicode(text):
    """
    Converte texto em fonte Bwgrkl para Unicode grego.
    
    Args:
        text: String em encoding Bwgrkl
        
    Returns:
        String em Unicode grego
    """
    if not text:
        return text
    
    result = []
    i = 0
    
    while i < len(text):
        # Tentar combinações de 5 caracteres (breathing + acento + iota subscript)
        if i + 4 < len(text):
            five_char = text[i:i+5]
            if five_char in BWGRKL_TO_UNICODE:
                result.append(BWGRKL_TO_UNICODE[five_char])
                i += 5
                continue
        
        # Tentar combinações de 4 caracteres
        if i + 3 < len(text):
            four_char = text[i:i+4]
            if four_char in BWGRKL_TO_UNICODE:
                result.append(BWGRKL_TO_UNICODE[four_char])
                i += 4
                continue
        
        # Tentar combinações de 3 caracteres
        if i + 2 < len(text):
            three_char = text[i:i+3]
            if three_char in BWGRKL_TO_UNICODE:
                result.append(BWGRKL_TO_UNICODE[three_char])
                i += 3
                continue
        
        # Tentar combinações de 2 caracteres (acentos + letras)
        if i + 1 < len(text):
            two_char = text[i:i+2]
            if two_char in BWGRKL_TO_UNICODE:
                result.append(BWGRKL_TO_UNICODE[two_char])
                i += 2
                continue
        
        # Tentar caractere único
        char = text[i]
        if char in BWGRKL_TO_UNICODE:
            result.append(BWGRKL_TO_UNICODE[char])
        else:
            # Manter caractere original se não houver mapeamento
            result.append(char)
        i += 1
    
    return ''.join(result)

# Teste
if __name__ == '__main__':
    # Exemplos de teste baseados no Metzger
    tests = [
        ('VAsa,f', 'Ἀσάφ'),  # Asaph
        ('VAmw,j', 'Ἀμώς'),  # Amos
        ('evge,nnhsen', 'ἐγέννησεν'),  # gerou
        ('VIhsou/j', 'Ἰησοῦς'),  # Jesus
        ('Cristo,j', 'Χριστός'),  # Cristo
        ('Mari,aj', 'Μαρίας'),  # Maria
    ]
    
    print("Testando conversor Bwgrkl → Unicode:\n")
    for bwgrkl, expected in tests:
        result = convert_bwgrkl_to_unicode(bwgrkl)
        status = "✓" if result == expected else "✗"
        print(f"{status} '{bwgrkl}' → '{result}' (esperado: '{expected}')")
