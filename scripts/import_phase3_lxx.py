#!/usr/bin/env python3
"""
Script de Importação - FASE 3: Septuaginta (LXX)
"""

import json
import sqlite3
from pathlib import Path
import sys

# Reutilizar funções
sys.path.insert(0, str(Path(__file__).parent))
from import_texts_v2 import (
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


def import_lxx_version(cursor, json_path: Path, version_code: str, version_name: str):
    """Importa versão da Septuaginta"""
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
            VALUES (?, ?, 'Greek', 'critical')
        ''', (version_code, version_name))
        version_id = cursor.lastrowid
        print(f"   Versão criada (ID: {version_id})")
    
    verses_imported = 0
    verses_skipped = 0
    
    verses = data.get('verses', [])
    
    for verse_data in verses:
        verse_reference = verse_data.get('reference')
        text = verse_data.get('text', '')
        
        if not verse_reference or not text:
            verses_skipped += 1
            continue
        
        # Obter ID do versículo
        verse_id = get_verse_id(cursor, verse_reference)
        if not verse_id:
            verses_skipped += 1
            continue
        
        # Limpar códigos morfológicos
        clean_text = clean_morphology_codes(text, aggressive=False)
        
        # Inserir ou atualizar
        cursor.execute('''
            INSERT OR REPLACE INTO version_verses (version_id, verse_id, verse_text)
            VALUES (?, ?, ?)
        ''', (version_id, verse_id, clean_text))
        
        verses_imported += 1
    
    return verses_imported, verses_skipped


def main():
    """Função principal - Fase 3"""
    files_phase3 = [
        ('textos_criticos_grego/SEPTUAGINTA_LXX/LXX_R-H/lxxrh.json', 'LXXRH', 'Septuaginta (Rahlfs-Hanhart)'),
    ]
    
    print("🚀 Iniciando FASE 3: Importação de Septuaginta (LXX)")
    print(f"📂 Banco de dados: {DB_PATH}")
    print(f"📂 Textos: {BASE_DIR}")
    print("=" * 80)
    
    conn = sqlite3.connect(str(DB_PATH))
    cursor = conn.cursor()
    
    try:
        for file_path, code, name in files_phase3:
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
            imported, skipped = import_lxx_version(cursor, full_path, code, name)
            
            print(f"   ✅ {imported} versículos importados, {skipped} pulados")
            
            stats['total_versions'] += 1
            stats['total_verses_imported'] += imported
            stats['total_verses_skipped'] += skipped
        
        conn.commit()
        
        print("\n" + "=" * 80)
        print("✅ FASE 3 CONCLUÍDA!")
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
