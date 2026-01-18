#!/usr/bin/env python3
"""
Script para inserir as 75 questões apologéticas geradas no banco SQLite3
"""

import sqlite3
import json
from datetime import datetime

DB_PATH = 'bibleworks_v27_minimal.db'
JSON_PATH = '/home/ubuntu/generate_apologetic_questions.json'

def insert_questions():
    """Insere todas as questões no banco de dados"""
    
    # Carregar questões do JSON
    with open(JSON_PATH, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    questions = [item['output'] for item in data['results'] if 'output' in item and item['output']]
    
    print(f"Total de questões carregadas: {len(questions)}")
    
    # Conectar ao banco
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Inserir questões
    inserted_count = 0
    errors = []
    
    for idx, q in enumerate(questions, 1):
        try:
            # Extrair category_id do input (formato: "2|Ateísmo")
            category_id = q.get('category_id')
            
            cursor.execute("""
                INSERT INTO apologetic_commentaries (
                    category_id,
                    book_code,
                    chapter,
                    verse_start,
                    verse_end,
                    title,
                    problem,
                    apologetic_response,
                    bible_references
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                category_id,
                q['book_code'],
                q['chapter'],
                q['verse_start'],
                q.get('verse_end'),
                q['title'],
                q['problem'],
                q['apologetic_response'],
                q['bible_references']
            ))
            inserted_count += 1
            print(f"✓ [{idx}/{len(questions)}] Questão inserida: {q['title'][:60]}...")
        except Exception as e:
            error_msg = f"Erro ao inserir questão {idx}: {e}"
            errors.append(error_msg)
            print(f"✗ {error_msg}")
    
    conn.commit()
    conn.close()
    
    print(f"\n{'='*70}")
    print(f"✅ Total de questões inseridas com sucesso: {inserted_count}/{len(questions)}")
    if errors:
        print(f"❌ Total de erros: {len(errors)}")
        for error in errors:
            print(f"   - {error}")
    print(f"{'='*70}")
    
    return inserted_count, len(errors)

if __name__ == '__main__':
    inserted, errors = insert_questions()
    exit(0 if errors == 0 else 1)
