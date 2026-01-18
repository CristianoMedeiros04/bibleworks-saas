#!/usr/bin/env python3
"""
Script para importar textos gregos e hebraicos do BibleWorks para o banco de dados.
Remove códigos morfológicos e mantém apenas o texto puro.
"""

import json
import sqlite3
import re
import os
from pathlib import Path

# Mapeamento de códigos de livros (inglês → português)
BOOK_MAPPING = {
    # Antigo Testamento
    'Gen': 'Gênesis', 'Exo': 'Êxodo', 'Lev': 'Levítico', 'Num': 'Números', 'Deu': 'Deuteronômio',
    'Jos': 'Josué', 'Jdg': 'Juízes', 'Rut': 'Rute', '1Sa': '1 Samuel', '2Sa': '2 Samuel',
    '1Ki': '1 Reis', '2Ki': '2 Reis', '1Ch': '1 Crônicas', '2Ch': '2 Crônicas',
    'Ezr': 'Esdras', 'Neh': 'Neemias', 'Est': 'Ester', 'Job': 'Jó', 'Psa': 'Salmos',
    'Pro': 'Provérbios', 'Ecc': 'Eclesiastes', 'Sng': 'Cântico dos Cânticos', 'Isa': 'Isaías',
    'Jer': 'Jeremias', 'Lam': 'Lamentações', 'Eze': 'Ezequiel', 'Dan': 'Daniel',
    'Hos': 'Oséias', 'Joe': 'Joel', 'Amo': 'Amós', 'Oba': 'Obadias', 'Jon': 'Jonas',
    'Mic': 'Miqueias', 'Nah': 'Naum', 'Hab': 'Habacuque', 'Zep': 'Sofonias',
    'Hag': 'Ageu', 'Zec': 'Zacarias', 'Mal': 'Malaquias',
    
    # Novo Testamento
    'Mat': 'Mateus', 'Mar': 'Marcos', 'Luk': 'Lucas', 'Joh': 'João',
    'Act': 'Atos', 'Rom': 'Romanos', '1Co': '1 Coríntios', '2Co': '2 Coríntios',
    'Gal': 'Gálatas', 'Eph': 'Efésios', 'Phi': 'Filipenses', 'Col': 'Colossenses',
    '1Th': '1 Tessalonicenses', '2Th': '2 Tessalonicenses', '1Ti': '1 Timóteo', '2Ti': '2 Timóteo',
    'Tit': 'Tito', 'Phm': 'Filemon', 'Heb': 'Hebreus', 'Jam': 'Tiago',
    '1Pe': '1 Pedro', '2Pe': '2 Pedro', '1Jo': '1 João', '2Jo': '2 João', '3Jo': '3 João',
    'Jud': 'Judas', 'Rev': 'Apocalipse'
}

# Versões prioritárias para importação
PRIORITY_VERSIONS = {
    # Textos Gregos
    'textos_criticos_grego/EDICOES_MODERNAS/Nestle-Aland_28/na28.json': {
        'code': 'NA28',
        'name': 'Nestle-Aland 28',
        'language': 'Greek',
        'type': 'Critical'
    },
    'textos_criticos_grego/EDICOES_MODERNAS/UBS_5/ubs5.json': {
        'code': 'UBS5',
        'name': 'UBS Greek New Testament 5th Edition',
        'language': 'Greek',
        'type': 'Critical'
    },
    'textos_criticos_grego/SEPTUAGINTA_LXX/LXX_Rahlfs/lxt.json': {
        'code': 'LXX',
        'name': 'Septuaginta (Rahlfs)',
        'language': 'Greek',
        'type': 'Critical'
    },
    'textos_criticos_grego/EDICOES_MODERNAS/Westcott-Hort/wht.json': {
        'code': 'WHT',
        'name': 'Westcott-Hort Greek New Testament',
        'language': 'Greek',
        'type': 'Critical'
    },
    
    # Textos Hebraicos
    'manuscritos_hebraico/WTT_Leningrad_Codex.json': {
        'code': 'WTT',
        'name': 'Westminster Leningrad Codex',
        'language': 'Hebrew',
        'type': 'Manuscript'
    },
    'textos_criticos_hebraico/BHS_Hebrew_OT.json': {
        'code': 'BHS',
        'name': 'Biblia Hebraica Stuttgartensia',
        'language': 'Hebrew',
        'type': 'Critical'
    },
    'textos_criticos_hebraico/DLZ_Delitzsch_Hebrew_NT.json': {
        'code': 'DHE',
        'name': 'Delitzsch Hebrew New Testament',
        'language': 'Hebrew',
        'type': 'Translation'
    }
}


def clean_morphology_codes(text):
    """
    Remove códigos morfológicos do BibleWorks e mantém apenas o texto puro.
    Códigos morfológicos aparecem como números, pontos, hífens e outros símbolos.
    """
    if not text:
        return text
    
    # Remove todos os números (códigos morfológicos)
    cleaned = re.sub(r'\d+', '', text)
    
    # Remove pontos que não fazem parte do texto (marcadores morfológicos)
    # Mantém apenas letras gregas/hebraicas e espaços
    cleaned = re.sub(r'[.,;:|/\\^~_\-\+\=\[\]{}()<>]', '', cleaned)
    
    # Remove espaços extras
    cleaned = re.sub(r'\s+', ' ', cleaned)
    cleaned = cleaned.strip()
    
    return cleaned


def get_verse_id(cursor, verse_reference):
    """Obtém o ID do versículo baseado na referência."""
    cursor.execute('SELECT verse_id FROM verses WHERE verse_reference = ?', (verse_reference,))
    result = cursor.fetchone()
    
    return result[0] if result else None


def import_version(cursor, json_path, version_info, base_dir):
    """Importa uma versão bíblica do JSON para o banco de dados."""
    full_path = os.path.join(base_dir, json_path)
    
    if not os.path.exists(full_path):
        print(f"❌ Arquivo não encontrado: {json_path}")
        return 0
    
    # Verificar se arquivo está vazio
    if os.path.getsize(full_path) == 0:
        print(f"⚠️  Arquivo vazio: {json_path}")
        return 0
    
    print(f"\n📖 Importando {version_info['name']} ({version_info['code']})...")
    
    try:
        with open(full_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
    except json.JSONDecodeError as e:
        print(f"❌ Erro ao ler JSON: {e}")
        return 0
    
    # Verificar se a versão já existe
    cursor.execute('SELECT version_id FROM text_versions WHERE version_code = ?', (version_info['code'],))
    version_result = cursor.fetchone()
    
    if version_result:
        version_id = version_result[0]
        print(f"   Versão já existe (ID: {version_id}). Atualizando versículos...")
        # Limpar versículos antigos
        cursor.execute('DELETE FROM version_verses WHERE version_id = ?', (version_id,))
    else:
        # Criar nova versão
        cursor.execute('''
            INSERT INTO text_versions (version_code, version_name, language_code, version_type)
            VALUES (?, ?, ?, ?)
        ''', (version_info['code'], version_info['name'], version_info['language'], version_info['type']))
        version_id = cursor.lastrowid
        print(f"   Versão criada (ID: {version_id})")
    
    # Importar versículos
    verses_imported = 0
    verses_skipped = 0
    
    for verse_data in data.get('verses', []):
        verse_reference = verse_data.get('reference')  # Ex: "Mat 1:1"
        # Suportar ambos formatos: 'text' e 'full_text'
        text = verse_data.get('text') or verse_data.get('full_text', '')
        
        if not verse_reference or not text:
            verses_skipped += 1
            continue
        
        # Obter ID do versículo
        verse_id = get_verse_id(cursor, verse_reference)
        if not verse_id:
            verses_skipped += 1
            continue
        
        # Limpar códigos morfológicos
        clean_text = clean_morphology_codes(text)
        
        # Inserir versículo
        try:
            cursor.execute('''
                INSERT INTO version_verses (version_id, verse_id, verse_text)
                VALUES (?, ?, ?)
            ''', (version_id, verse_id, clean_text))
            verses_imported += 1
        except sqlite3.IntegrityError:
            # Versículo duplicado (não deveria acontecer após DELETE)
            verses_skipped += 1
    
    print(f"   ✅ {verses_imported} versículos importados, {verses_skipped} pulados")
    return verses_imported


def main():
    """Função principal."""
    # Caminhos
    script_dir = Path(__file__).parent
    project_dir = script_dir.parent
    db_path = project_dir / 'bibleworks_complete_v2.1.db'
    texts_dir = Path('/home/ubuntu/upload/Textos_Greek_e_Hebrew')
    
    if not texts_dir.exists():
        print(f"❌ Diretório de textos não encontrado: {texts_dir}")
        return
    
    if not db_path.exists():
        print(f"❌ Banco de dados não encontrado: {db_path}")
        return
    
    print("🚀 Iniciando importação de textos gregos e hebraicos...")
    print(f"📂 Banco de dados: {db_path}")
    print(f"📂 Textos: {texts_dir}")
    
    # Conectar ao banco de dados
    conn = sqlite3.connect(str(db_path))
    cursor = conn.cursor()
    
    total_verses = 0
    
    try:
        # Importar cada versão prioritária
        for json_path, version_info in PRIORITY_VERSIONS.items():
            verses = import_version(cursor, json_path, version_info, texts_dir)
            total_verses += verses
        
        # Commit das mudanças
        conn.commit()
        print(f"\n✅ Importação concluída! Total: {total_verses} versículos importados")
        
    except Exception as e:
        print(f"\n❌ Erro durante importação: {e}")
        import traceback
        traceback.print_exc()
        conn.rollback()
        raise
    
    finally:
        conn.close()


if __name__ == '__main__':
    main()
