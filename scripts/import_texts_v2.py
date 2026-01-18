#!/usr/bin/env python3
"""
Script Aprimorado de Importação de Textos Bíblicos
Versão 2.0 - Com detecção automática de estrutura e validação rigorosa
"""

import json
import re
import sqlite3
from pathlib import Path
from typing import Dict, List, Tuple, Optional
import sys

# Configurações
DB_PATH = Path('/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db')
BASE_DIR = Path('/home/ubuntu/upload/Textos_Greek_e_Hebrew')

# Estatísticas globais
stats = {
    'total_versions': 0,
    'total_verses_imported': 0,
    'total_verses_skipped': 0,
    'errors': []
}


def detect_text_field(verse_data: dict) -> Optional[str]:
    """
    Detecta automaticamente qual campo contém o texto do versículo.
    Retorna o nome do campo ou None se não encontrar.
    """
    # Prioridade: text > full_text > words
    if 'text' in verse_data and verse_data['text']:
        return 'text'
    elif 'full_text' in verse_data and verse_data['full_text']:
        return 'full_text'
    elif 'words' in verse_data and isinstance(verse_data['words'], list):
        # Tentar extrair texto das palavras
        return 'words'
    return None


def extract_text_from_words(words: List[dict]) -> str:
    """
    Extrai texto de uma lista de palavras (formato BHS).
    """
    if not words:
        return ''
    
    text_parts = []
    for word in words:
        if isinstance(word, dict):
            # Tentar diferentes campos
            text = word.get('hebrew') or word.get('greek') or word.get('text') or word.get('word')
            if text:
                text_parts.append(text)
        elif isinstance(word, str):
            text_parts.append(word)
    
    return ' '.join(text_parts)


def clean_morphology_codes(text: str, aggressive: bool = False) -> str:
    """
    Remove códigos morfológicos do texto.
    
    Args:
        text: Texto original
        aggressive: Se True, remove mais agressivamente (para textos muito codificados)
    """
    if not text:
        return text
    
    # Remove todos os números (códigos morfológicos)
    cleaned = re.sub(r'\d+', '', text)
    
    if aggressive:
        # Modo agressivo: remove pontuação morfológica mas preserva pontuação textual
        # Remove: . , ; : | / \ ^ ~ _ - + = [ ] { } ( ) < >
        cleaned = re.sub(r'[.,;:|/\\^~_\-\+\=\[\]{}()<>]', '', cleaned)
    else:
        # Modo normal: remove apenas marcadores óbvios
        cleaned = re.sub(r'[|/\\^~_\[\]{}]', '', cleaned)
    
    # Remove espaços extras
    cleaned = re.sub(r'\s+', ' ', cleaned)
    cleaned = cleaned.strip()
    
    return cleaned


def get_verse_id(cursor, verse_reference: str) -> Optional[int]:
    """Obtém o ID do versículo baseado na referência."""
    cursor.execute('SELECT verse_id FROM verses WHERE verse_reference = ?', (verse_reference,))
    result = cursor.fetchone()
    return result[0] if result else None


def analyze_json_structure(json_path: Path) -> Dict:
    """
    Analisa a estrutura de um arquivo JSON antes da importação.
    Retorna um dicionário com informações sobre a estrutura.
    """
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    metadata = data.get('metadata', {})
    verses = data.get('verses', [])
    
    # Analisar primeiro versículo
    structure_info = {
        'version_name': metadata.get('version_name', json_path.stem.upper()),
        'version_code': metadata.get('version_code', json_path.stem.upper()),
        'total_verses': metadata.get('total_verses', len(verses)),
        'has_metadata': bool(metadata),
        'text_field': None,
        'has_morphology': False,
        'sample_text': '',
        'encoding_issues': []
    }
    
    if verses:
        first_verse = verses[0]
        structure_info['text_field'] = detect_text_field(first_verse)
        structure_info['has_morphology'] = 'morphology' in first_verse
        
        # Extrair amostra de texto
        if structure_info['text_field'] == 'text':
            structure_info['sample_text'] = first_verse.get('text', '')[:60]
        elif structure_info['text_field'] == 'full_text':
            structure_info['sample_text'] = first_verse.get('full_text', '')[:60]
        elif structure_info['text_field'] == 'words':
            words_text = extract_text_from_words(first_verse.get('words', []))
            structure_info['sample_text'] = words_text[:60]
    
    return structure_info


def import_version(
    cursor,
    json_path: Path,
    version_code: str,
    version_name: str,
    language: str,
    dry_run: bool = False
) -> Tuple[int, int]:
    """
    Importa uma versão bíblica do JSON para o banco de dados.
    
    Returns:
        Tuple[verses_imported, verses_skipped]
    """
    # Carregar JSON
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    # Verificar se versão já existe
    cursor.execute('SELECT version_id FROM text_versions WHERE version_code = ?', (version_code,))
    existing = cursor.fetchone()
    
    if existing:
        version_id = existing[0]
        print(f"   Versão já existe (ID: {version_id}). Atualizando versículos...")
    else:
        if not dry_run:
            cursor.execute('''
                INSERT INTO text_versions (version_code, version_name, language_code, version_type)
                VALUES (?, ?, ?, 'critical')
            ''', (version_code, version_name, language))
            version_id = cursor.lastrowid
            print(f"   Versão criada (ID: {version_id})")
        else:
            version_id = -1
            print(f"   [DRY-RUN] Versão seria criada")
    
    # Importar versículos
    verses_imported = 0
    verses_skipped = 0
    
    verses = data.get('verses', [])
    text_field = detect_text_field(verses[0]) if verses else None
    
    if not text_field:
        print(f"   ❌ ERRO: Não foi possível detectar campo de texto")
        return 0, len(verses)
    
    for verse_data in verses:
        verse_reference = verse_data.get('reference')
        
        # Extrair texto baseado no campo detectado
        if text_field == 'text':
            text = verse_data.get('text', '')
        elif text_field == 'full_text':
            text = verse_data.get('full_text', '')
        elif text_field == 'words':
            text = extract_text_from_words(verse_data.get('words', []))
        else:
            text = ''
        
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
        
        if not clean_text or len(clean_text) < 3:
            # Texto muito curto após limpeza, pode ter sido removido demais
            clean_text = clean_morphology_codes(text, aggressive=False)
        
        if not dry_run:
            # Inserir ou atualizar versículo
            cursor.execute('''
                INSERT OR REPLACE INTO version_verses (version_id, verse_id, verse_text)
                VALUES (?, ?, ?)
            ''', (version_id, verse_id, clean_text))
        
        verses_imported += 1
    
    return verses_imported, verses_skipped


def main():
    """Função principal"""
    # Arquivos da Fase 1
    files_phase1 = [
        ('textos_criticos_grego/EDICOES_MODERNAS/Nestle-Aland_27/na27.json', 'NA27', 'Nestle-Aland 27th Edition', 'Greek'),
        ('textos_criticos_grego/EDICOES_MODERNAS/UBS_4/ubs4.json', 'UBS4', 'UBS Greek New Testament 4th Edition', 'Greek'),
        ('textos_criticos_grego/EDICOES_CLASSICAS/Tischendorf_8ed/tis.json', 'TIS', 'Tischendorf 8th Edition', 'Greek'),
        ('textos_criticos_grego/EDICOES_CLASSICAS/Stephanus_1550/ste.json', 'STE', 'Stephanus Textus Receptus 1550', 'Greek'),
        ('textos_criticos_grego/EDICOES_CLASSICAS/Scrivener_1881-1894/scr.json', 'SCR', 'Scrivener Textus Receptus 1881', 'Greek'),
    ]
    
    print("🚀 Iniciando FASE 1: Importação de Textos Críticos Gregos")
    print(f"📂 Banco de dados: {DB_PATH}")
    print(f"📂 Textos: {BASE_DIR}")
    print("=" * 80)
    
    # Conectar ao banco
    conn = sqlite3.connect(str(DB_PATH))
    cursor = conn.cursor()
    
    try:
        for file_path, code, name, lang in files_phase1:
            full_path = BASE_DIR / file_path
            
            if not full_path.exists():
                print(f"\n❌ {code}: Arquivo não encontrado - {file_path}")
                stats['errors'].append(f"{code}: Arquivo não encontrado")
                continue
            
            print(f"\n📖 Importando {name} ({code})...")
            
            # Analisar estrutura
            structure = analyze_json_structure(full_path)
            print(f"   Estrutura: campo '{structure['text_field']}', {structure['total_verses']} versículos")
            print(f"   Amostra: {structure['sample_text']}...")
            
            # Importar
            imported, skipped = import_version(cursor, full_path, code, name, lang, dry_run=False)
            
            print(f"   ✅ {imported} versículos importados, {skipped} pulados")
            
            stats['total_versions'] += 1
            stats['total_verses_imported'] += imported
            stats['total_verses_skipped'] += skipped
        
        # Commit
        conn.commit()
        
        print("\n" + "=" * 80)
        print("✅ FASE 1 CONCLUÍDA!")
        print(f"   Versões importadas: {stats['total_versions']}")
        print(f"   Versículos importados: {stats['total_verses_imported']}")
        print(f"   Versículos pulados: {stats['total_verses_skipped']}")
        
        if stats['errors']:
            print(f"\n⚠️  Erros encontrados:")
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
