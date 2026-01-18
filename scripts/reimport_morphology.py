#!/usr/bin/env python3
"""
Script de Reimportação - Versões com Morfologia
Reimporta apenas as 10 versões com morfologia para corrigir duplicação
"""

import sys
import os
import sqlite3
from pathlib import Path

# Adicionar diretório de scripts ao path
sys.path.insert(0, str(Path(__file__).parent))

from beta_code_converter import convert_file

# Configurações
UPLOAD_DIR_CRITICOS = Path("/home/ubuntu/upload/Grego/Grego_Textos_Críticos")
DB_PATH = Path("/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db")

# Versões com morfologia para reimportar
VERSIONS_WITH_MORPHOLOGY = [
    # RODADA 1
    {
        "file": UPLOAD_DIR_CRITICOS / "na28_greek_nt_Morfologia.cat",
        "code": "NA28",
        "name": "Nestle-Aland 28ª Edição",
    },
    {
        "file": UPLOAD_DIR_CRITICOS / "ubs5_5th_ed_greek_new_testament_morfologia.cat",
        "code": "UBS5",
        "name": "United Bible Societies 5ª Edição",
    },
    {
        "file": UPLOAD_DIR_CRITICOS / "lxxrh_lxx(R-H)_Morfologia.cat",
        "code": "LXXRH",
        "name": "LXX Rahlfs-Hanhart",
    },
    # RODADA 2
    {
        "file": UPLOAD_DIR_CRITICOS / "awhm_Westcott_Hort_NT_Morfologia.cat",
        "code": "WHT",
        "name": "Westcott-Hort",
    },
    {
        "file": UPLOAD_DIR_CRITICOS / "tim_tischendorf_nt_morfologia.cat",
        "code": "TIS",
        "name": "Tischendorf 8ª Edição",
    },
    {
        "file": UPLOAD_DIR_CRITICOS / "na27-m_na27_greek_nt_morfologia.cat",
        "code": "NA27",
        "name": "Nestle-Aland 27ª Edição",
    },
    {
        "file": UPLOAD_DIR_CRITICOS / "ubs4_greek_nt_morfologia.cat",
        "code": "UBS4",
        "name": "United Bible Societies 4ª Edição",
    },
]

def parse_reference(ref_str):
    """Parse referência bíblica (ex: 'Mat 1:1')"""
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

def get_verse_id(cursor, book_code, chapter_num, verse_num):
    """Obtém verse_id do banco de dados"""
    cursor.execute("""
        SELECT v.verse_id
        FROM verses v
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE b.book_code = ? 
          AND c.chapter_number = ? 
          AND v.verse_number = ?
    """, (book_code, chapter_num, verse_num))
    
    result = cursor.fetchone()
    return result[0] if result else None

def get_version_id(cursor, version_code):
    """Obtém version_id do banco de dados"""
    cursor.execute("""
        SELECT version_id FROM text_versions 
        WHERE version_code = ?
    """, (version_code,))
    
    result = cursor.fetchone()
    return result[0] if result else None

def reimport_version(cursor, version_info):
    """Reimporta uma versão bíblica"""
    print("=" * 80)
    print(f"Reimportando: {version_info['name']} ({version_info['code']})")
    print("=" * 80)
    
    # Obter version_id
    version_id = get_version_id(cursor, version_info["code"])
    if not version_id:
        print(f"❌ Versão não encontrada no banco: {version_info['code']}")
        return {"imported": 0, "ignored": 0, "errors": 1}
    
    print(f"✅ Version ID: {version_id}")
    
    # Limpar dados antigos desta versão
    cursor.execute("DELETE FROM version_verses WHERE version_id = ?", (version_id,))
    print(f"🗑️  Dados antigos removidos")
    
    # Converter arquivo
    input_file = version_info["file"]
    if not input_file.exists():
        print(f"❌ Arquivo não encontrado: {input_file}")
        return {"imported": 0, "ignored": 0, "errors": 1}
    
    print(f"📖 Processando arquivo: {input_file.name}")
    
    output_file = Path(f"/tmp/{version_info['code']}_converted_fixed.txt")
    morphology_file = Path(f"/tmp/{version_info['code']}_morphology_fixed.json")
    
    try:
        stats = convert_file(str(input_file), str(output_file), str(morphology_file))
        print(f"✅ Encoding detectado: {stats['encoding']}")
    except Exception as e:
        print(f"❌ Erro na conversão: {e}")
        import traceback
        traceback.print_exc()
        return {"imported": 0, "ignored": 0, "errors": 1}
    
    # Importar versículos
    imported = 0
    ignored = 0
    errors = 0
    
    with open(output_file, 'r', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            
            # Parse: "Mat 1:1 texto..."
            parts = line.split(maxsplit=2)
            if len(parts) < 3:
                ignored += 1
                continue
            
            reference = f"{parts[0]} {parts[1]}"
            text = parts[2]
            
            # Parse referência
            book_code, chapter, verse = parse_reference(reference)
            if not book_code:
                ignored += 1
                continue
            
            # Obter verse_id
            verse_id = get_verse_id(cursor, book_code, chapter, verse)
            if not verse_id:
                ignored += 1
                continue
            
            # Inserir versículo
            try:
                cursor.execute("""
                    INSERT INTO version_verses (version_id, verse_id, verse_text)
                    VALUES (?, ?, ?)
                """, (version_id, verse_id, text))
                imported += 1
                
                if imported % 1000 == 0:
                    print(f"  ⏳ Importados: {imported:,} versículos...")
            except Exception as e:
                errors += 1
                if errors < 5:  # Mostrar apenas os primeiros erros
                    print(f"  ❌ Erro ao importar {reference}: {e}")
    
    print(f"📊 Estatísticas:")
    print(f"  ✅ Importados: {imported:,} versículos")
    print(f"  ⏭️  Ignorados: {ignored:,} versículos")
    print(f"  ❌ Erros: {errors}")
    
    return {"imported": imported, "ignored": ignored, "errors": errors}

def main():
    """Função principal"""
    print("🔧 REIMPORTAÇÃO: Corrigindo Versões com Morfologia")
    print("=" * 80)
    print(f"Total de versões: {len(VERSIONS_WITH_MORPHOLOGY)}")
    print("=" * 80)
    print()
    
    # Conectar ao banco
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Estatísticas gerais
    total_imported = 0
    total_ignored = 0
    total_errors = 0
    success_count = 0
    
    # Reimportar cada versão
    for version_info in VERSIONS_WITH_MORPHOLOGY:
        try:
            stats = reimport_version(cursor, version_info)
            conn.commit()
            
            total_imported += stats["imported"]
            total_ignored += stats["ignored"]
            total_errors += stats["errors"]
            
            if stats["imported"] > 0:
                success_count += 1
            
            print()
        except Exception as e:
            print(f"❌ Erro fatal ao reimportar {version_info['code']}: {e}")
            import traceback
            traceback.print_exc()
            conn.rollback()
            print()
    
    conn.close()
    
    # Resumo final
    print("=" * 80)
    print("RESUMO FINAL")
    print("=" * 80)
    print(f"✅ Versões reimportadas com sucesso: {success_count}/{len(VERSIONS_WITH_MORPHOLOGY)}")
    print(f"❌ Versões com erro: {len(VERSIONS_WITH_MORPHOLOGY) - success_count}/{len(VERSIONS_WITH_MORPHOLOGY)}")
    print(f"📊 Total de versículos importados: {total_imported:,}")
    print(f"⏭️  Total de versículos ignorados: {total_ignored:,}")
    print(f"❌ Total de erros: {total_errors}")
    print()
    
    if success_count == len(VERSIONS_WITH_MORPHOLOGY):
        print("🎉 REIMPORTAÇÃO CONCLUÍDA COM SUCESSO!")
    else:
        print("⚠️  REIMPORTAÇÃO CONCLUÍDA COM ALGUNS ERROS")

if __name__ == "__main__":
    main()
