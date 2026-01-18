#!/usr/bin/env python3
"""
Script de Importação - FASE 2: Textos Críticos Hebraicos
"""

import json
import re
import sqlite3
from pathlib import Path
import sys

# Reutilizar funções do script v2
sys.path.insert(0, str(Path(__file__).parent))
from import_texts_v2 import (
    detect_text_field,
    extract_text_from_words,
    clean_morphology_codes,
    get_verse_id,
    analyze_json_structure
)

DB_PATH = Path('/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db')
BASE_DIR = Path('/home/ubuntu/upload/Textos_Greek_e_Hebrew')

stats = {
    'total_versions': 0,
    'total_verses_imported': 0,
    'total_verses_skipped': 0,
    'errors': []
}


def import_version_hebrew(
    cursor,
    json_path: Path,
    version_code: str,
    version_name: str,
    language: str
):
    """Importa versão hebraica"""
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    # Verificar se versão já existe
    cursor.execute('SELECT version_id FROM text_versions WHERE version_code = ?', (version_code,))
    existing = cursor.fetchone()
    
    if existing:
        version_id = existing[0]
        print(f"   Versão já existe (ID: {version_id}). Atualizando versículos...")
    else:
        cursor.execute('''
            INSERT INTO text_versions (version_code, version_name, language_code, version_type)
            VALUES (?, ?, ?, 'critical')
        ''', (version_code, version_name, language))
        version_id = cursor.lastrowid
        print(f"   Versão criada (ID: {version_id})")
    
    verses_imported = 0
    verses_skipped = 0
    
    verses = data.get('verses', [])
    
    for verse_data in verses:
        verse_reference = verse_data.get('reference')
        
        # Extrair texto (priorizar full_text para hebraico)
        text = verse_data.get('full_text') or verse_data.get('text', '')
        
        if not text and 'words' in verse_data:
            text = extract_text_from_words(verse_data.get('words', []))
        
        if not verse_reference or not text:
            verses_skipped += 1
            continue
        
        # Obter ID do versículo
        verse_id = get_verse_id(cursor, verse_reference)
        if not verse_id:
            verses_skipped += 1
            continue
        
        # Limpar códigos morfológicos (modo suave para hebraico)
        clean_text = clean_morphology_codes(text, aggressive=False)
        
        # Inserir ou atualizar
        cursor.execute('''
            INSERT OR REPLACE INTO version_verses (version_id, verse_id, verse_text)
            VALUES (?, ?, ?)
        ''', (version_id, verse_id, clean_text))
        
        verses_imported += 1
    
    return verses_imported, verses_skipped


def main():
    """Função principal - Fase 2"""
    files_phase2 = [
        ('textos_criticos_hebraico/HNT_Salkinson_Ginsburg_NT.json', 'HNT', 'Salkinson-Ginsburg Hebrew NT', 'Hebrew'),
        ('textos_criticos_hebraico/MHT_Modern_Hebrew_NT.json', 'MHT', 'Modern Hebrew NT', 'Hebrew'),
        ('textos_criticos_hebraico/SMP_Samaritan_Pentateuch.json', 'SMP', 'Samaritan Pentateuch', 'Hebrew'),
        ('textos_criticos_hebraico/PES_Peshitta_Syriac.json', 'PES', 'Peshitta Syriac', 'Syriac'),
        ('textos_criticos_hebraico/TAR_Targumim_Aramaic.json', 'TAR', 'Targumim Aramaic', 'Aramaic'),
    ]
    
    print("🚀 Iniciando FASE 2: Importação de Textos Críticos Hebraicos")
    print(f"📂 Banco de dados: {DB_PATH}")
    print(f"📂 Textos: {BASE_DIR}")
    print("=" * 80)
    
    conn = sqlite3.connect(str(DB_PATH))
    cursor = conn.cursor()
    
    try:
        for file_path, code, name, lang in files_phase2:
            full_path = BASE_DIR / file_path
            
            if not full_path.exists():
                print(f"\n❌ {code}: Arquivo não encontrado")
                stats['errors'].append(f"{code}: Arquivo não encontrado")
                continue
            
            print(f"\n📖 Importando {name} ({code})...")
            
            # Analisar estrutura
            structure = analyze_json_structure(full_path)
            print(f"   Estrutura: campo '{structure['text_field']}', {structure['total_verses']} versículos")
            print(f"   Amostra: {structure['sample_text']}...")
            
            # Importar
            imported, skipped = import_version_hebrew(cursor, full_path, code, name, lang)
            
            print(f"   ✅ {imported} versículos importados, {skipped} pulados")
            
            stats['total_versions'] += 1
            stats['total_verses_imported'] += imported
            stats['total_verses_skipped'] += skipped
        
        conn.commit()
        
        print("\n" + "=" * 80)
        print("✅ FASE 2 CONCLUÍDA!")
        print(f"   Versões importadas: {stats['total_versions']}")
        print(f"   Versículos importados: {stats['total_verses_imported']}")
        print(f"   Versículos pulados: {stats['total_verses_skipped']}")
        
        if stats['errors']:
            print(f"\n⚠️  Erros:")
            for error in stats['errors']:
                print(f"   - {error}")
        
    except Exception as e:
        print(f"\n❌ ERRO FATAL: {str(e)}")
        conn.rollback()
        sys.exit(1)
    finally:
        conn.close()


if __name__ == '__main__':
    main()
