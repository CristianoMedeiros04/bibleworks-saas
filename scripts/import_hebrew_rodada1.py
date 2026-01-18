#!/usr/bin/env python3
"""
Importação RODADA 1 - Textos Massoréticos com Morfologia
WTM: Westminster Leningrad Morphology
JDP: Hebrew Accent Tagging (Dr. Price)
"""

import sys
import sqlite3
import json
from pathlib import Path

# Importar conversor
sys.path.insert(0, str(Path(__file__).parent))
from hebrew_converter_v2 import convert_file

# Configurações
DB_PATH = "/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db"
BASE_PATH = "/home/ubuntu/upload/Hebraico_new/Hebraico"

# Mapeamento de livros (BibleWorks → DB em português)
BOOK_MAP = {
    'Gen': 'Gênesis', 'Exo': 'Êxodo', 'Lev': 'Levítico', 'Num': 'Números', 'Deu': 'Deuteronômio',
    'Jos': 'Josué', 'Jdg': 'Juízes', 'Rut': 'Rute', '1Sa': '1 Samuel', '2Sa': '2 Samuel',
    '1Ki': '1 Reis', '2Ki': '2 Reis', '1Ch': '1 Crônicas', '2Ch': '2 Crônicas',
    'Ezr': 'Esdras', 'Neh': 'Neemias', 'Est': 'Ester', 'Job': 'Jó', 'Psa': 'Salmos',
    'Pro': 'Provérbios', 'Ecc': 'Eclesiastes', 'Sng': 'Cântico dos Cânticos', 'Isa': 'Isaías',
    'Jer': 'Jeremias', 'Lam': 'Lamentações', 'Eze': 'Ezequiel', 'Dan': 'Daniel',
    'Hos': 'Oséias', 'Joe': 'Joel', 'Amo': 'Amós', 'Oba': 'Obadias', 'Jon': 'Jonas',
    'Mic': 'Miquéias', 'Nah': 'Naum', 'Hab': 'Habacuque', 'Zep': 'Sofonias',
    'Hag': 'Ageu', 'Zec': 'Zacarias', 'Mal': 'Malaquias',
}

# Versões a importar
VERSIONS = [
    {
        'code': 'WTM',
        'name': 'Westminster Leningrad Morphology',
        'file': 'wtm westminster hebrew ot morphology.cat',
        'language': 'heb',
        'category': 'Textos Massoréticos (AT)',
        'subcategory': 'Com Morfologia',
    },
    {
        'code': 'JDP',
        'name': 'Hebrew Accent Tagging (Dr. J.D. Price)',
        'file': 'jdp hebrew accent tagging by dr. j.d. price.cat',
        'language': 'heb',
        'category': 'Textos Massoréticos (AT)',
        'subcategory': 'Com Morfologia',
    },
]

def parse_reference(ref):
    """Parse referência bíblica"""
    parts = ref.split()
    if len(parts) != 2:
        return None, None, None
    
    book_code = parts[0]
    book_name = BOOK_MAP.get(book_code)
    if not book_name:
        return None, None, None
    
    chapter_verse = parts[1].split(':')
    if len(chapter_verse) != 2:
        return None, None, None
    
    try:
        chapter = int(chapter_verse[0])
        verse = int(chapter_verse[1])
        return book_name, chapter, verse
    except ValueError:
        return None, None, None

def get_verse_id(conn, book_name, chapter, verse):
    """Busca verse_id no banco"""
    cursor = conn.cursor()
    cursor.execute("""
        SELECT v.verse_id
        FROM verses v
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE b.book_name = ? AND c.chapter_number = ? AND v.verse_number = ?
    """, (book_name, chapter, verse))
    result = cursor.fetchone()
    return result[0] if result else None

def import_version(version_info):
    """Importa uma versão"""
    print(f"\n{'='*80}")
    print(f"Importando: {version_info['name']}")
    print(f"{'='*80}")
    
    # Converter arquivo
    input_path = Path(BASE_PATH) / version_info['file']
    print(f"Convertendo arquivo: {input_path.name}")
    
    verses = convert_file(input_path)
    print(f"Total de versículos convertidos: {len(verses)}")
    
    # Conectar ao banco
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Verificar se versão já existe
    cursor.execute("SELECT version_id FROM text_versions WHERE version_code = ?", (version_info['code'],))
    existing = cursor.fetchone()
    
    if existing:
        version_id = existing[0]
        print(f"Versão já existe (ID: {version_id}). Atualizando...")
        cursor.execute("DELETE FROM version_verses WHERE version_id = ?", (version_id,))
    else:
        # Inserir versão
        cursor.execute("""
            INSERT INTO text_versions (
                version_code, version_name, language_code, version_type,
                has_morphology, category, subcategory
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (
            version_info['code'],
            version_info['name'],
            version_info['language'],
            'original',  # version_type
            True,  # has_morphology
            version_info['category'],
            version_info['subcategory']
        ))
        version_id = cursor.lastrowid
        print(f"Versão criada (ID: {version_id})")
    
    # Importar versículos
    imported = 0
    ignored = 0
    
    for verse_data in verses:
        book_name, chapter, verse = parse_reference(verse_data['reference'])
        
        if not book_name:
            ignored += 1
            continue
        
        verse_id = get_verse_id(conn, book_name, chapter, verse)
        
        if not verse_id:
            ignored += 1
            continue
        
        # Preparar morfologia (JSON)
        morphology_json = json.dumps(verse_data['morphology'], ensure_ascii=False) if verse_data['morphology'] else None
        
        # Inserir texto
        cursor.execute("""
            INSERT INTO version_verses (version_id, verse_id, verse_text, morphology)
            VALUES (?, ?, ?, ?)
        """, (version_id, verse_id, verse_data['text'], morphology_json))
        
        imported += 1
    
    conn.commit()
    conn.close()
    
    print(f"✅ Importados: {imported} versículos")
    print(f"⚠️  Ignorados: {ignored} versículos")
    
    return imported, ignored

def main():
    """Função principal"""
    print("="*80)
    print("RODADA 1: Textos Massoréticos com Morfologia")
    print("="*80)
    
    total_imported = 0
    total_ignored = 0
    
    for version_info in VERSIONS:
        try:
            imported, ignored = import_version(version_info)
            total_imported += imported
            total_ignored += ignored
        except Exception as e:
            print(f"❌ Erro ao importar {version_info['code']}: {e}")
            import traceback
            traceback.print_exc()
    
    print(f"\n{'='*80}")
    print(f"RODADA 1 CONCLUÍDA")
    print(f"{'='*80}")
    print(f"Total importado: {total_imported} versículos")
    print(f"Total ignorado: {total_ignored} versículos")
    print(f"Versões: {len(VERSIONS)}")

if __name__ == "__main__":
    main()
