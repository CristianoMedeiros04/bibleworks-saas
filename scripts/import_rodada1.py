#!/usr/bin/env python3
"""
Script de Importação - RODADA 1
Importa 6 versões críticas principais:
- NA28 (com e sem morfologia)
- UBS5 (com e sem morfologia)
- LXX Rahlfs-Hanhart (com e sem morfologia)
"""

import sqlite3
import sys
import os
from pathlib import Path

# Adicionar diretório de scripts ao path
sys.path.insert(0, str(Path(__file__).parent))

from beta_code_converter import convert_file, process_line

# ============================================================================
# CONFIGURAÇÃO
# ============================================================================

DB_PATH = '/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db'
GREGO_DIR = '/home/ubuntu/upload/Grego/Grego_Textos_Críticos'

# Versões da RODADA 1
VERSIONS = [
    {
        'code': 'NA28',
        'name': 'Nestle-Aland 28ª Edição',
        'file': 'na28_greek_nt_Morfologia.cat',
        'category': 'Textos Críticos (NT)',
        'subcategory': 'Com Morfologia',
        'has_morphology': True,
        'order': 1,
        'coverage': 'NT'
    },
    {
        'code': 'NA28-TEXT',
        'name': 'Nestle-Aland 28ª Edição (Texto)',
        'file': 'na28_greek_nt_text.cat',
        'category': 'Textos Críticos (NT)',
        'subcategory': 'Sem Morfologia',
        'has_morphology': False,
        'order': 2,
        'coverage': 'NT'
    },
    {
        'code': 'UBS5',
        'name': 'United Bible Societies 5ª Edição',
        'file': 'ubs5_5th_ed_greek_new_testament_morfologia.cat',
        'category': 'Textos Críticos (NT)',
        'subcategory': 'Com Morfologia',
        'has_morphology': True,
        'order': 3,
        'coverage': 'NT'
    },
    {
        'code': 'UBS5-TEXT',
        'name': 'United Bible Societies 5ª Edição (Texto)',
        'file': 'ubs5_5th_ed_greek_new_testament.cat',
        'category': 'Textos Críticos (NT)',
        'subcategory': 'Sem Morfologia',
        'has_morphology': False,
        'order': 4,
        'coverage': 'NT'
    },
    {
        'code': 'LXXRH',
        'name': 'Septuaginta Rahlfs-Hanhart',
        'file': 'lxxrh_lxx(R-H)_Morfologia.cat',
        'category': 'Septuaginta (AT)',
        'subcategory': 'Com Morfologia',
        'has_morphology': True,
        'order': 1,
        'coverage': 'OT'
    },
    {
        'code': 'LXXRH-TEXT',
        'name': 'Septuaginta Rahlfs-Hanhart (Texto)',
        'file': 'lxxrh_lxx(R-H)_text.cat',
        'category': 'Septuaginta (AT)',
        'subcategory': 'Sem Morfologia',
        'has_morphology': False,
        'order': 2,
        'coverage': 'OT'
    },
]

# ============================================================================
# FUNÇÕES AUXILIARES
# ============================================================================

def parse_reference(ref_str):
    """
    Parseia referência bíblica (ex: Mat 1:1)
    Returns: (book_code, chapter, verse)
    """
    parts = ref_str.split()
    if len(parts) < 2:
        return None, None, None
    
    book_code = parts[0]
    chapter_verse = parts[1]
    
    if ':' in chapter_verse:
        chapter, verse = chapter_verse.split(':', 1)
        return book_code, int(chapter), int(verse)
    else:
        return book_code, int(chapter_verse), 1

def get_or_create_version(conn, version_info):
    """
    Obtém ou cria versão no banco de dados
    Returns: version_id
    """
    cursor = conn.cursor()
    
    # Verificar se já existe
    cursor.execute("""
        SELECT version_id FROM text_versions WHERE version_code = ?
    """, (version_info['code'],))
    
    row = cursor.fetchone()
    if row:
        # Atualizar informações
        cursor.execute("""
            UPDATE text_versions SET
                version_name = ?,
                category = ?,
                subcategory = ?,
                display_order = ?,
                has_morphology = ?
            WHERE version_id = ?
        """, (
            version_info['name'],
            version_info['category'],
            version_info['subcategory'],
            version_info['order'],
            1 if version_info['has_morphology'] else 0,
            row[0]
        ))
        return row[0]
    
    # Criar nova versão
    cursor.execute("""
        INSERT INTO text_versions (
            version_code, version_name, language_code, version_type,
            has_morphology, category, subcategory, display_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        version_info['code'],
        version_info['name'],
        'grc',  # grego antigo
        'critical',
        1 if version_info['has_morphology'] else 0,
        version_info['category'],
        version_info['subcategory'],
        version_info['order']
    ))
    
    return cursor.lastrowid

def get_verse_id(conn, book_code, chapter, verse):
    """
    Obtém verse_id do banco de dados
    """
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT v.verse_id
        FROM verses v
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE b.book_code = ? AND c.chapter_number = ? AND v.verse_number = ?
    """, (book_code, chapter, verse))
    
    row = cursor.fetchone()
    return row[0] if row else None

def import_version(conn, version_info):
    """
    Importa uma versão bíblica completa
    """
    print(f"\n{'='*80}")
    print(f"Importando: {version_info['name']} ({version_info['code']})")
    print(f"Categoria: {version_info['category']} → {version_info['subcategory']}")
    print(f"{'='*80}")
    
    # Obter ou criar versão
    version_id = get_or_create_version(conn, version_info)
    print(f"✅ Version ID: {version_id}")
    
    # Caminho do arquivo
    file_path = os.path.join(GREGO_DIR, version_info['file'])
    
    if not os.path.exists(file_path):
        print(f"❌ Arquivo não encontrado: {file_path}")
        return False
    
    # Limpar versículos existentes desta versão
    cursor = conn.cursor()
    cursor.execute("DELETE FROM version_verses WHERE version_id = ?", (version_id,))
    deleted = cursor.rowcount
    if deleted > 0:
        print(f"🗑️  Removidos {deleted} versículos antigos")
    
    # Processar arquivo
    print(f"📖 Processando arquivo: {version_info['file']}")
    
    encodings = ['utf-8', 'latin-1', 'cp1252']
    file_content = None
    
    for enc in encodings:
        try:
            with open(file_path, 'r', encoding=enc) as f:
                file_content = f.readlines()
            print(f"✅ Encoding detectado: {enc}")
            break
        except:
            continue
    
    if file_content is None:
        print(f"❌ Não foi possível ler o arquivo")
        return False
    
    # Importar versículos
    imported = 0
    skipped = 0
    errors = 0
    
    for line_num, line in enumerate(file_content, 1):
        try:
            result = process_line(line)
            
            if result is None:
                continue
            
            # Parsear referência
            book_code, chapter, verse = parse_reference(result['reference'])
            
            if not book_code or not chapter or not verse:
                skipped += 1
                continue
            
            # Obter verse_id
            verse_id = get_verse_id(conn, book_code, chapter, verse)
            
            if not verse_id:
                skipped += 1
                continue
            
            # Inserir versículo
            cursor.execute("""
                INSERT INTO version_verses (version_id, verse_id, verse_text)
                VALUES (?, ?, ?)
            """, (version_id, verse_id, result['text']))
            
            imported += 1
            
            # Progresso
            if imported % 1000 == 0:
                print(f"  ⏳ Importados: {imported:,} versículos...")
        
        except Exception as e:
            errors += 1
            if errors <= 5:  # Mostrar apenas primeiros 5 erros
                print(f"  ⚠️  Erro na linha {line_num}: {e}")
    
    # Commit
    conn.commit()
    
    # Estatísticas
    print(f"\n📊 Estatísticas:")
    print(f"  ✅ Importados: {imported:,} versículos")
    print(f"  ⏭️  Ignorados: {skipped:,} versículos")
    print(f"  ❌ Erros: {errors:,}")
    
    return True

# ============================================================================
# MAIN
# ============================================================================

def main():
    print("="*80)
    print("RODADA 1 - Importação de Textos Críticos Principais")
    print("="*80)
    print(f"\nBanco de dados: {DB_PATH}")
    print(f"Diretório: {GREGO_DIR}")
    print(f"\nVersões a importar: {len(VERSIONS)}")
    
    # Conectar ao banco
    conn = sqlite3.connect(DB_PATH)
    
    # Importar cada versão
    success_count = 0
    for version_info in VERSIONS:
        try:
            if import_version(conn, version_info):
                success_count += 1
        except Exception as e:
            print(f"\n❌ ERRO FATAL ao importar {version_info['code']}: {e}")
            import traceback
            traceback.print_exc()
    
    # Fechar conexão
    conn.close()
    
    # Resumo final
    print("\n" + "="*80)
    print("RESUMO FINAL")
    print("="*80)
    print(f"✅ Versões importadas com sucesso: {success_count}/{len(VERSIONS)}")
    print(f"❌ Versões com erro: {len(VERSIONS) - success_count}/{len(VERSIONS)}")
    
    if success_count == len(VERSIONS):
        print("\n🎉 RODADA 1 CONCLUÍDA COM SUCESSO!")
        return 0
    else:
        print("\n⚠️  RODADA 1 CONCLUÍDA COM ERROS")
        return 1

if __name__ == '__main__':
    sys.exit(main())
