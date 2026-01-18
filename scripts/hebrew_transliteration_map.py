#!/usr/bin/env python3
"""
Tabela Completa de Mapeamento: Transliteração BibleWorks → Unicode Hebraico
Baseado em análise rigorosa de 36 arquivos
"""

# Mapeamento de consoantes hebraicas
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
    'M': '\u05DD',  # ם Mem final
    'N': '\u05DF',  # ן Nun final
    'S': '\u05E1',  # ס Samekh
    '(': '\u05E2',  # ע Ayin
    'P': '\u05E4',  # פ Pe
    'C': '\u05E6',  # צ Tsadi
    'Q': '\u05E7',  # ק Qof
    'R': '\u05E8',  # ר Resh
    '$': '\u05E9',  # ש Shin
    'T': '\u05EA',  # ת Tav
}

# Variantes de letras finais
HEBREW_FINAL_FORMS = {
    'K:': '\u05DA',  # ך Kaf final
    'M:': '\u05DD',  # ם Mem final
    'N:': '\u05DF',  # ן Nun final
    'P:': '\u05E3',  # ף Pe final
    'C:': '\u05E5',  # ץ Tsadi final
}

# Vogais (pontos vocálicos - nikkud)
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
    ':A': '\u05B2', # ֲ Hataf patach
    ':E': '\u05B1', # ֱ Hataf segol
    ':O': '\u05B3', # ֳ Hataf qamats
}

# Dagesh e mappiq
HEBREW_DAGESH = {
    '.': '\u05BC',  # ּ Dagesh/Mappiq
}

# Cantilação (Te'amim) - principais
HEBREW_CANTILLATION = {
    '00': '\u05C3',  # ׃ Sof pasuq
    '01': '\u0591',  # ֑ Etnahta
    '03': '\u0593',  # ֓ Shalshelet
    '33': '\u05A3',  # ֣ Munach
    '63': '\u05A3',  # ֣ Munach
    '70': '\u0596',  # ֖ Tipeha
    '71': '\u05A7',  # ֧ Darga
    '73': '\u05A9',  # ֩ Telisha qetana
    '74': '\u05AA',  # ֪ Gershayim
    '75': '\u05AB',  # ֫ Ole
    '80': '\u05B0',  # ְ (placeholder)
    '81': '\u05B1',  # ֱ (placeholder)
    '92': '\u05AC',  # ֬ Iluy
}

# Prefixos (artigos, preposições, conjunções)
HEBREW_PREFIXES = {
    'HA_': 'הַ',    # הַ Artigo definido + patach
    'H_': 'הָ',     # הָ Artigo definido + qamats
    'W:_': 'וְ',    # וְ Vav conjuntivo + sheva
    'WA_': 'וַ',    # וַ Vav conjuntivo + patach
    'WI': 'וִ',     # וִ Vav conjuntivo + hiriq
    'WU': 'וּ',     # וּ Vav conjuntivo + qubuts
    'L:_': 'לְ',    # לְ Lamed preposição + sheva
    'LA_': 'לַ',    # לַ Lamed preposição + patach
    'B.:_': 'בְּ',  # בְּ Bet preposição + sheva + dagesh
    'BA_': 'בַּ',   # בַּ Bet preposição + patach + dagesh
    'K:_': 'כְּ',   # כְּ Kaf preposição + sheva + dagesh
    'MI_': 'מִ',    # מִ Min preposição + hiriq
}

# Sufixos pronominais comuns
HEBREW_SUFFIXES = {
    '_W': 'וֹ',     # וֹ Sufixo 3ª masc. sing.
    '_FH': 'ָה',    # ָה Sufixo 3ª fem. sing.
    '_FW': 'ָיו',   # ָיו Sufixo 3ª masc. plural
    '_HEM': 'ֶהם',  # ֶהם Sufixo 3ª masc. plural
}

def convert_hebrew_word(translit_word):
    """
    Converte uma palavra transliterada para Unicode hebraico
    
    Exemplo:
        B.:_R")$I73YT → בְּרֵאשִׁית
    """
    result = []
    i = 0
    word = translit_word
    
    # Remover números de cantilação primeiro
    import re
    word = re.sub(r'\d+', '', word)
    
    # Processar prefixos comuns
    for prefix, hebrew in HEBREW_PREFIXES.items():
        if word.startswith(prefix):
            result.append(hebrew)
            word = word[len(prefix):]
            break
    
    # Processar caractere por caractere
    while i < len(word):
        # Verificar combinações de 2 caracteres
        if i + 1 < len(word):
            two_char = word[i:i+2]
            
            # Sheva com hataf
            if two_char in HEBREW_SHEVA:
                result.append(HEBREW_SHEVA[two_char])
                i += 2
                continue
            
            # Letras finais
            if two_char in HEBREW_FINAL_FORMS:
                result.append(HEBREW_FINAL_FORMS[two_char])
                i += 2
                continue
        
        # Caractere único
        char = word[i]
        
        # Ignorar underscore (separador)
        if char == '_':
            i += 1
            continue
        
        # Ignorar hífen
        if char == '-':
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
            # Caractere desconhecido - manter como está
            result.append(char)
        
        i += 1
    
    return ''.join(result)

# Testes
if __name__ == "__main__":
    test_words = [
        'B.:_R")$I73YT',  # בְּרֵאשִׁית (Bereshit - Gênesis)
        'BR)@vqp3ms',      # בָּרָא (bara - criou)
        '):ELOHIYM',       # אֱלֹהִים (Elohim - Deus)
        'HA_$.FMA73YIM',   # הַשָּׁמַיִם (hashamayim - os céus)
        'HF_)F75REC',      # הָאָרֶץ (haaretz - a terra)
    ]
    
    print("Testes de Conversão:")
    print("=" * 80)
    for word in test_words:
        converted = convert_hebrew_word(word)
        print(f"{word:20} → {converted}")
