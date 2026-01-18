#!/usr/bin/env python3
"""
Conversor Universal Beta Code → Unicode
Suporta 4 formatos:
1. Simples: apenas Beta Code
2. Morfologia Padrão: Beta Code + @código
3. Morfologia Manuscrito: Beta Code + @código+sxxx
4. BGM Combinado: palavras duplicadas (display + morfologia)
"""

import re
import sys

# ============================================================================
# TABELAS DE CONVERSÃO BETA CODE → UNICODE
# ============================================================================

# Letras gregas básicas
GREEK_LETTERS = {
    'a': 'α', 'b': 'β', 'g': 'γ', 'd': 'δ', 'e': 'ε', 'z': 'ζ',
    'h': 'η', 'q': 'θ', 'i': 'ι', 'k': 'κ', 'l': 'λ', 'm': 'μ',
    'n': 'ν', 'c': 'ξ', 'o': 'ο', 'p': 'π', 'r': 'ρ', 's': 'σ',
    't': 'τ', 'u': 'υ', 'f': 'φ', 'x': 'χ', 'y': 'ψ', 'w': 'ω',
    '*a': 'Α', '*b': 'Β', '*g': 'Γ', '*d': 'Δ', '*e': 'Ε', '*z': 'Ζ',
    '*h': 'Η', '*q': 'Θ', '*i': 'Ι', '*k': 'Κ', '*l': 'Λ', '*m': 'Μ',
    '*n': 'Ν', '*c': 'Ξ', '*o': 'Ο', '*p': 'Π', '*r': 'Ρ', '*s': 'Σ',
    '*t': 'Τ', '*u': 'Υ', '*f': 'Φ', '*x': 'Χ', '*y': 'Ψ', '*w': 'Ω',
}

# Diacríticos combinantes Unicode
DIACRITICS = {
    ')': '\u0313',  # smooth breathing (ἀ)
    '(': '\u0314',  # rough breathing (ἁ)
    '/': '\u0301',  # acute accent (ά)
    '\\': '\u0300', # grave accent (ὰ)
    '^': '\u0342',  # circumflex (ᾶ)
    '+': '\u0308',  # diaeresis (ϊ)
    '|': '\u0345',  # iota subscript (ᾳ)
}

# ============================================================================
# FUNÇÕES DE CONVERSÃO
# ============================================================================

def beta_to_unicode(beta_text):
    """
    Converte Beta Code para Unicode grego
    
    Args:
        beta_text: Texto em Beta Code
        
    Returns:
        Texto em Unicode grego
    """
    if not beta_text:
        return ''
    
    result = []
    i = 0
    
    while i < len(beta_text):
        # Maiúsculas (começam com *)
        if i < len(beta_text) - 1 and beta_text[i] == '*':
            letter_key = beta_text[i:i+2]
            if letter_key in GREEK_LETTERS:
                result.append(GREEK_LETTERS[letter_key])
                i += 2
                # Processar diacríticos após maiúscula
                while i < len(beta_text) and beta_text[i] in DIACRITICS:
                    result.append(DIACRITICS[beta_text[i]])
                    i += 1
                continue
        
        # Minúsculas
        if beta_text[i] in GREEK_LETTERS:
            result.append(GREEK_LETTERS[beta_text[i]])
            i += 1
            # Processar diacríticos após minúscula
            while i < len(beta_text) and beta_text[i] in DIACRITICS:
                result.append(DIACRITICS[beta_text[i]])
                i += 1
            continue
        
        # Diacríticos isolados (não deveriam acontecer, mas tratar)
        if beta_text[i] in DIACRITICS:
            result.append(DIACRITICS[beta_text[i]])
            i += 1
            continue
        
        # Caracteres não-gregos (pontuação, espaços, números)
        result.append(beta_text[i])
        i += 1
    
    # Aplicar regra de sigma final
    text = ''.join(result)
    text = apply_final_sigma(text)
    
    return text

def apply_final_sigma(text):
    """
    Converte σ para ς (sigma final) quando apropriado
    
    Args:
        text: Texto em Unicode grego
        
    Returns:
        Texto com sigma final aplicado
    """
    # Substituir σ por ς antes de espaços, pontuação ou fim de string
    text = re.sub(r'σ(\s|[,.:;!?·\u0387]|$)', r'ς\1', text)
    return text

# ============================================================================
# DETECÇÃO DE FORMATO
# ============================================================================

def detect_format(line):
    """
    Detecta o formato da linha
    
    Returns:
        'simple': apenas Beta Code
        'standard': Beta Code + @morfologia
        'manuscript': Beta Code + @morfologia+sxxx
        'bgm': palavras duplicadas (display + morfologia)
    """
    if not line or ' ' not in line:
        return 'simple'
    
    parts = line.split(' ', 1)
    if len(parts) < 2:
        return 'simple'
    
    text = parts[1]
    words = text.split()
    
    # Sem @ = simples
    if '@' not in text:
        return 'simple'
    
    # BGM: palavras duplicadas (display + lema@morfologia)
    # Padrão: palavra1 palavra1@morfologia palavra2 palavra2@morfologia...
    # Ignorar primeira palavra se for número de versículo (ex: "1:1")
    start_idx = 1 if ':' in words[0] else 0
    
    if len(words) >= start_idx + 4:
        # Verificar padrão: ímpares sem @, pares com @
        sample_words = words[start_idx:start_idx+6]
        has_odd_without = sum(1 for i in range(0, len(sample_words), 2) if '@' not in sample_words[i])
        has_even_with = sum(1 for i in range(1, len(sample_words), 2) if '@' in sample_words[i])
        
        # Se maioria segue padrão BGM (display sem @, lema com @)
        if has_odd_without >= 2 and has_even_with >= 2:
            return 'bgm'
    
    # Manuscrito: tem +s no código morfológico
    if '+s' in text:
        return 'manuscript'
    
    # Padrão: tem @ mas não é BGM nem manuscrito
    return 'standard'

# ============================================================================
# PROCESSADORES POR FORMATO
# ============================================================================

def process_simple(text):
    """
    Processa formato simples (apenas Beta Code)
    
    Returns:
        (unicode_text, morphology_data)
    """
    unicode_text = beta_to_unicode(text)
    return unicode_text, []

def process_standard(text):
    """
    Processa formato padrão (Beta Code + @morfologia)
    
    Returns:
        (unicode_text, morphology_data)
    """
    words = text.split()
    unicode_words = []
    morphology_data = []
    
    for word_index, word in enumerate(words):
        if '@' in word:
            beta_code, morphology = word.split('@', 1)
        else:
            beta_code = word
            morphology = None
        
        unicode_word = beta_to_unicode(beta_code)
        unicode_words.append(unicode_word)
        
        if morphology:
            morphology_data.append({
                'word_index': word_index,
                'word': unicode_word,
                'morphology': morphology
            })
    
    unicode_text = ' '.join(unicode_words)
    return unicode_text, morphology_data

def process_manuscript(text):
    """
    Processa formato manuscrito (Beta Code + @morfologia+sxxx)
    
    Returns:
        (unicode_text, morphology_data)
    """
    words = text.split()
    unicode_words = []
    morphology_data = []
    
    for word_index, word in enumerate(words):
        if '@' in word:
            beta_code, morph_full = word.split('@', 1)
            # Separar morfologia base do sufixo +sxxx
            if '+' in morph_full:
                morphology, suffix = morph_full.split('+', 1)
            else:
                morphology = morph_full
                suffix = None
        else:
            beta_code = word
            morphology = None
            suffix = None
        
        unicode_word = beta_to_unicode(beta_code)
        unicode_words.append(unicode_word)
        
        if morphology:
            morph_data = {
                'word_index': word_index,
                'word': unicode_word,
                'morphology': morphology
            }
            if suffix:
                morph_data['suffix'] = suffix
            morphology_data.append(morph_data)
    
    unicode_text = ' '.join(unicode_words)
    return unicode_text, morphology_data

def process_bgm(text):
    """
    Processa formato BGM (palavras duplicadas: display + morfologia)
    Padrão: palavra1 palavra1@morfologia palavra2 palavra2@morfologia...
    
    Returns:
        (unicode_text, morphology_data)
    """
    words = text.split()
    unicode_words = []
    morphology_data = []
    
    # Ignorar primeira palavra se for número de versículo
    start_idx = 1 if ':' in words[0] else 0
    
    # Processar pares: (display, lema@morfologia)
    for i in range(start_idx, len(words) - 1, 2):
        display_word = words[i]  # Posição par (0,2,4...) = forma flexionada
        morph_word = words[i+1]  # Posição ímpar (1,3,5...) = lema@morfologia
        
        if '@' in morph_word:
            lemma_beta, morphology = morph_word.split('@', 1)
        else:
            lemma_beta = morph_word
            morphology = None
        
        lemma_unicode = beta_to_unicode(lemma_beta)
        display_unicode = beta_to_unicode(display_word)
        
        # Usar forma flexionada (display) para exibição, não o lema
        unicode_words.append(display_unicode)
        
        if morphology:
            morphology_data.append({
                'word_index': i // 2,
                'lemma': lemma_unicode,
                'display_form': display_unicode,
                'morphology': morphology
            })
    
    unicode_text = ' '.join(unicode_words)
    return unicode_text, morphology_data

# ============================================================================
# PROCESSADOR UNIVERSAL
# ============================================================================

def process_line(line):
    """
    Processa uma linha detectando automaticamente o formato
    
    Args:
        line: Linha do arquivo .cat
        
    Returns:
        dict com:
            - reference: Referência bíblica
            - text: Texto em Unicode
            - morphology: Lista de dados morfológicos (se houver)
            - format: Formato detectado
    """
    line = line.strip()
    
    if not line or ' ' not in line:
        return None
    
    # Separar referência e texto
    # Referência é: BookCode Chapter:Verse (ex: Mat 1:1)
    parts = line.split(' ', 2)  # Dividir em 3 partes: book, chapter:verse, text
    if len(parts) < 3:
        return None
    
    reference = f"{parts[0]} {parts[1]}"  # Combinar book + chapter:verse
    text = parts[2]
    
    # Detectar formato
    format_type = detect_format(line)
    
    # Processar de acordo com o formato
    if format_type == 'simple':
        unicode_text, morphology = process_simple(text)
    elif format_type == 'standard':
        unicode_text, morphology = process_standard(text)
    elif format_type == 'manuscript':
        unicode_text, morphology = process_manuscript(text)
    elif format_type == 'bgm':
        unicode_text, morphology = process_bgm(text)
    else:
        unicode_text, morphology = process_simple(text)
    
    return {
        'reference': reference,
        'text': unicode_text,
        'morphology': morphology,
        'format': format_type
    }

def convert_file(input_path, output_path, output_morphology=None, encoding='utf-8'):
    """
    Converte arquivo .cat completo para Unicode
    
    Args:
        input_path: Caminho do arquivo .cat de entrada
        output_path: Caminho do arquivo de saída (texto Unicode)
        output_morphology: Caminho do arquivo JSON de morfologia (opcional)
        encoding: Encoding do arquivo de entrada (padrão: utf-8)
    """
    import json
    
    all_morphology = []
    format_stats = {'simple': 0, 'standard': 0, 'manuscript': 0, 'bgm': 0}
    
    # Tentar diferentes encodings
    encodings = [encoding, 'latin-1', 'cp1252', 'iso-8859-1']
    file_content = None
    
    for enc in encodings:
        try:
            with open(input_path, 'r', encoding=enc) as f:
                file_content = f.readlines()
            break
        except (UnicodeDecodeError, Exception):
            continue
    
    if file_content is None:
        raise ValueError(f"Não foi possível ler o arquivo com nenhum encoding: {input_path}")
    
    # Processar linhas
    with open(output_path, 'w', encoding='utf-8') as f_out:
        for line_num, line in enumerate(file_content, 1):
            result = process_line(line)
            
            if result is None:
                continue
            
            # Escrever texto Unicode
            f_out.write(f"{result['reference']} {result['text']}\n")
            
            # Coletar morfologia
            if result['morphology']:
                for morph_item in result['morphology']:
                    morph_item['reference'] = result['reference']
                    morph_item['line_number'] = line_num
                    all_morphology.append(morph_item)
            
            # Estatísticas
            format_stats[result['format']] += 1
    
    # Salvar morfologia se solicitado
    if output_morphology and all_morphology:
        with open(output_morphology, 'w', encoding='utf-8') as f_morph:
            json.dump(all_morphology, f_morph, ensure_ascii=False, indent=2)
    
    return {
        'format_stats': format_stats,
        'morphology_count': len(all_morphology),
        'encoding': enc
    }

# ============================================================================
# INTERFACE DE LINHA DE COMANDO
# ============================================================================

if __name__ == '__main__':
    if len(sys.argv) < 3:
        print("Uso: python beta_code_converter.py <input.cat> <output.txt> [morphology.json]")
        print()
        print("Exemplos:")
        print("  python beta_code_converter.py na28.cat na28_unicode.txt")
        print("  python beta_code_converter.py na28.cat na28_unicode.txt na28_morph.json")
        sys.exit(1)
    
    input_file = sys.argv[1]
    output_file = sys.argv[2]
    morph_file = sys.argv[3] if len(sys.argv) > 3 else None
    
    print(f"Convertendo: {input_file}")
    print(f"Saída: {output_file}")
    if morph_file:
        print(f"Morfologia: {morph_file}")
    print()
    
    try:
        format_stats, morph_count = convert_file(input_file, output_file, morph_file)
        
        print("✅ Conversão concluída!")
        print()
        print("Estatísticas:")
        print(f"  - Formato simples: {format_stats['simple']} linhas")
        print(f"  - Formato padrão: {format_stats['standard']} linhas")
        print(f"  - Formato manuscrito: {format_stats['manuscript']} linhas")
        print(f"  - Formato BGM: {format_stats['bgm']} linhas")
        print(f"  - Total de morfologias: {morph_count}")
        
    except Exception as e:
        print(f"❌ Erro: {e}")
        sys.exit(1)
