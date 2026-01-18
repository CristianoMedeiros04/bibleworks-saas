#!/usr/bin/env python3
"""
Script para extrair outlines bíblicos do documento Word e converter para JSON.
A estrutura hierárquica é preservada com seções, subseções e perícopes.
"""

import json
import re
from docx import Document
from pathlib import Path

def parse_reference(ref_str):
    """
    Converte uma referência bíblica em formato estruturado.
    Ex: "1:1–2:3" -> {"start": {"chapter": 1, "verse": 1}, "end": {"chapter": 2, "verse": 3}}
    """
    if not ref_str:
        return None
    
    # Remove parênteses e espaços extras, incluindo caracteres Unicode especiais
    ref_str = ref_str.strip().strip('()').replace('\u2060', '').replace('\u00a0', ' ').strip()
    
    # Normalizar diferentes tipos de traços
    ref_str = ref_str.replace('–', '-').replace('—', '-').replace('⁠', '')
    
    # Padrão para referências como "1:1-2:3"
    match = re.match(r'(\d+):(\d+)\s*-\s*(\d+):(\d+)', ref_str)
    if match:
        return {
            "start": {"chapter": int(match.group(1)), "verse": int(match.group(2))},
            "end": {"chapter": int(match.group(3)), "verse": int(match.group(4))}
        }
    
    # Padrão para mesmo capítulo: "1:1-15"
    match = re.match(r'(\d+):(\d+)\s*-\s*(\d+)', ref_str)
    if match:
        chapter = int(match.group(1))
        return {
            "start": {"chapter": chapter, "verse": int(match.group(2))},
            "end": {"chapter": chapter, "verse": int(match.group(3))}
        }
    
    # Padrão para versículo único: "1:1"
    match = re.match(r'(\d+):(\d+)', ref_str)
    if match:
        chapter = int(match.group(1))
        verse = int(match.group(2))
        return {
            "start": {"chapter": chapter, "verse": verse},
            "end": {"chapter": chapter, "verse": verse}
        }
    
    return None

def extract_title_and_reference(text):
    """
    Extrai o título e a referência de uma linha.
    Ex: "The Creation of the Heavens and the Earth ( 1:1–2:3 )" 
    -> ("The Creation of the Heavens and the Earth", {"start": ..., "end": ...})
    """
    # Limpar caracteres Unicode especiais
    text = text.replace('\u2060', '').replace('\u00a0', ' ').strip()
    
    # Padrão para encontrar referência entre parênteses no final
    # Suporta formatos como ( 1:1–2:3 ) ou (1:1-2:3)
    match = re.search(r'^(.+?)\s*\(\s*(\d+:\d+(?:\s*[–-]\s*\d+(?::\d+)?)?)\s*\)\s*$', text)
    if match:
        title = match.group(1).strip()
        ref_str = match.group(2).strip()
        return title, parse_reference(ref_str)
    
    # Se não encontrar, retorna o texto inteiro como título
    return text.strip(), None

def clean_text(text):
    """Remove marcadores de lista e limpa o texto."""
    # Remove numeração romana, alfabética ou numérica
    text = re.sub(r'^[ivxlcdm]+\.\s*', '', text, flags=re.IGNORECASE)
    text = re.sub(r'^[a-z]\.\s*', '', text)
    text = re.sub(r'^\d+\.\s*', '', text)
    return text.strip()

def process_document(doc_path):
    """
    Processa o documento Word e extrai a estrutura de outlines.
    """
    doc = Document(doc_path)
    
    books = {}
    current_book = None
    
    # Estrutura para rastrear níveis
    level_stack = []  # [(level, item), ...]
    
    # Lista de livros bíblicos para identificação
    bible_books = [
        "Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy",
        "Joshua", "Judges", "Ruth", "1 Samuel", "2 Samuel",
        "1 Kings", "2 Kings", "1 Chronicles", "2 Chronicles",
        "Ezra", "Nehemiah", "Esther", "Job", "Psalms", "Proverbs",
        "Ecclesiastes", "Songs", "Song of Solomon", "Isaiah", "Jeremiah",
        "Lamentations", "Ezekiel", "Daniel", "Hosea", "Joel",
        "Amos", "Obadiah", "Jonah", "Micah", "Nahum",
        "Habakkuk", "Zephaniah", "Haggai", "Zechariah", "Malachi",
        "Matthew", "Mark", "Luke", "John", "Acts",
        "Romans", "1 Corinthians", "2 Corinthians", "Galatians", "Ephesians",
        "Philippians", "Colossians", "1 Thessalonians", "2 Thessalonians",
        "1 Timothy", "2 Timothy", "Titus", "Philemon", "Hebrews",
        "James", "1 Peter", "2 Peter", "1 John", "2 John",
        "3 John", "Jude", "Revelation"
    ]
    
    in_outline = False
    
    for para in doc.paragraphs:
        text = para.text.strip()
        
        if not text:
            continue
        
        # Detectar início de um novo livro
        if text in bible_books:
            current_book = text
            books[current_book] = {
                "name": current_book,
                "sections": []
            }
            in_outline = False
            level_stack = []
            continue
        
        # Detectar início do outline
        if text == "Outline":
            in_outline = True
            continue
        
        if not in_outline or not current_book:
            continue
        
        # Determinar o nível baseado no marcador
        level = -1
        cleaned = text
        
        # Nível 0: "1.", "2.", etc. (seções principais)
        if re.match(r'^\d+\.\s', text):
            level = 0
            cleaned = clean_text(text)
        # Nível 1: "a.", "b.", etc.
        elif re.match(r'^[a-z]\.\s', text):
            level = 1
            cleaned = clean_text(text)
        # Nível 2: "i.", "ii.", etc. (romano minúsculo)
        elif re.match(r'^[ivxlcdm]+\.\s', text, re.IGNORECASE):
            level = 2
            cleaned = clean_text(text)
        else:
            continue
        
        # Extrair título e referência
        title, reference = extract_title_and_reference(cleaned)
        
        item = {
            "title": title,
            "reference": reference,
            "subsections": []
        }
        
        # Encontrar o pai correto
        while level_stack and level_stack[-1][0] >= level:
            level_stack.pop()
        
        if not level_stack:
            # Item de nível superior
            books[current_book]["sections"].append(item)
        else:
            # Adicionar como filho do último item de nível inferior
            parent = level_stack[-1][1]
            parent["subsections"].append(item)
        
        level_stack.append((level, item))
    
    return books

def main():
    doc_path = Path("/home/ubuntu/bibleworks_saas/docs/bsb_book_outlines.docx")
    output_path = Path("/home/ubuntu/bibleworks_saas/client/src/data/bibleOutlines.json")
    
    # Criar diretório se não existir
    output_path.parent.mkdir(parents=True, exist_ok=True)
    
    print(f"Processando documento: {doc_path}")
    books = process_document(doc_path)
    
    print(f"Livros extraídos: {len(books)}")
    for book_name, book_data in books.items():
        sections_count = len(book_data.get("sections", []))
        print(f"  - {book_name}: {sections_count} seções principais")
    
    # Salvar como JSON
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(books, f, ensure_ascii=False, indent=2)
    
    print(f"\nJSON salvo em: {output_path}")
    
    # Mostrar exemplo de Genesis
    if "Genesis" in books:
        print("\n=== Exemplo: Genesis ===")
        gen = books["Genesis"]
        for i, section in enumerate(gen["sections"][:2]):
            print(f"\n{i+1}. {section['title']}")
            if section['reference']:
                print(f"   Ref: {section['reference']}")
            for j, sub in enumerate(section.get("subsections", [])[:3]):
                print(f"   {chr(97+j)}. {sub['title']}")
                if sub['reference']:
                    print(f"      Ref: {sub['reference']}")

if __name__ == "__main__":
    main()
