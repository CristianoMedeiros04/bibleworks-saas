#!/usr/bin/env python3
"""
Script de Reimportação Completa - Todas as Versões Gregas
Reimporta todas as 25 versões para aplicar correção de circunflexo
"""

import sys
import os
import sqlite3
from pathlib import Path

# Adicionar diretório de scripts ao path
sys.path.insert(0, str(Path(__file__).parent))

from beta_code_converter import convert_file

# Configurações
UPLOAD_DIR = Path("/home/ubuntu/upload/Grego/Grego_Textos_Críticos")
DB_PATH = Path("/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db")

# Todas as versões gregas (RODADAS 1, 2 e 3)
ALL_GREEK_VERSIONS = [
    # RODADA 1 - Textos Críticos Principais
    {"file": "na28_greek_nt_Morfologia.cat", "code": "NA28"},
    {"file": "na28_greek_nt_Text.cat", "code": "NA28-TEXT"},
    {"file": "ubs5_5th_ed_greek_new_testament_morfologia.cat", "code": "UBS5"},
    {"file": "ubs5_5th_ed_greek_new_testament.cat", "code": "UBS5-TEXT"},
    {"file": "lxxrh_lxx(R-H)_Morfologia.cat", "code": "LXXRH"},
    {"file": "lxxrh_lxx(R-H)_Text.cat", "code": "LXXRH-TEXT"},
    
    # RODADA 2 - Textos Críticos Históricos
    {"file": "awhm_Westcott_Hort_NT_Morfologia.cat", "code": "WHT"},
    {"file": "awh_westcott_hort_nt_text.cat", "code": "WHT-TEXT"},
    {"file": "tim_tischendorf_nt_morfologia.cat", "code": "TIS"},
    {"file": "ti_tischendorf_8th_ed_nt_text.cat", "code": "TIS-TEXT"},
    {"file": "na27-m_na27_greek_nt_morfologia.cat", "code": "NA27"},
    {"file": "na27_na27_greek_nt_text.cat", "code": "NA27-TEXT"},
    {"file": "ubs4_greek_nt_morfologia.cat", "code": "UBS4"},
    {"file": "ubs4_ubs4_greek_nt_text.cat", "code": "UBS4-TEXT"},
    {"file": "tr_tregelles_nt_text.cat", "code": "TRE"},
    {"file": "lac_lachmann_nt(1842-1850)_text.cat", "code": "LAC"},
    
    # RODADA 3 - Textos Bizantinos
    {"file": "stm_stephanus_1550_morfologia.cat", "code": "STE-M"},
    {"file": "ste_stephanus_nt(1550)_text.cat", "code": "STE"},
    {"file": "scm_scrivenere_nt(1894)_morfologia.cat", "code": "SCR-M"},
    {"file": "scr_scrivener_rt(1894)_text.cat", "code": "SCR"},
    {"file": "bft_byzantine_NT(RP 1995)_Text.cat", "code": "BYZ-RP"},
    {"file": "wft_byzantine_nt(RP1995)_text.cat", "code": "BYZ-RP2"},
    {"file": "bgnt_family_35_based_byzantine_greek_nt(CSPMT).cat", "code": "FAM35"},
    {"file": "goc_greek_orthodox_church_nt.cat", "code": "GOC"},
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
    version_code = version_info["code"]
    filename = version_info["file"]
    
    # Obter version_id
    version_id = get_version_id(cursor, version_code)
    if not version_id:
        print(f"  ⏭️  Versão não encontrada no banco: {version_code}")
        return {"imported": 0, "ignored": 0, "errors": 1}
    
    # Limpar dados antigos desta versão
    cursor.execute("DELETE FROM version_verses WHERE version_id = ?", (version_id,))
    
    # Converter arquivo
    input_file = UPLOAD_DIR / filename
    if not input_file.exists():
        print(f"  ❌ Arquivo não encontrado: {filename}")
        return {"imported": 0, "ignored": 0, "errors": 1}
    
    output_file = Path(f"/tmp/{version_code}_fixed.txt")
    morphology_file = Path(f"/tmp/{version_code}_morphology.json")
    
    try:
        stats = convert_file(str(input_file), str(output_file), str(morphology_file))
    except Exception as e:
        print(f"  ❌ Erro na conversão: {e}")
        return {"imported": 0, "ignored": 0, "errors": 1}
    
    # Importar versículos
    imported = 0
    ignored = 0
    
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
            except Exception as e:
                pass  # Ignorar erros silenciosamente
    
    return {"imported": imported, "ignored": ignored, "errors": 0}

def main():
    """Função principal"""
    print("🔧 REIMPORTAÇÃO COMPLETA: Corrigindo Circunflexo em Todas as Versões Gregas")
    print("=" * 80)
    print(f"Total de versões: {len(ALL_GREEK_VERSIONS)}")
    print("=" * 80)
    print()
    
    # Conectar ao banco
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Estatísticas gerais
    total_imported = 0
    success_count = 0
    
    # Reimportar cada versão
    for i, version_info in enumerate(ALL_GREEK_VERSIONS, 1):
        version_code = version_info["code"]
        print(f"[{i:2}/{len(ALL_GREEK_VERSIONS)}] {version_code:15}", end=" ", flush=True)
        
        try:
            stats = reimport_version(cursor, version_info)
            conn.commit()
            
            if stats["imported"] > 0:
                print(f"✅ {stats['imported']:,} versículos")
                total_imported += stats["imported"]
                success_count += 1
            else:
                print(f"❌ Erro")
        except Exception as e:
            print(f"❌ Erro: {e}")
            conn.rollback()
    
    conn.close()
    
    # Resumo final
    print()
    print("=" * 80)
    print("RESUMO FINAL")
    print("=" * 80)
    print(f"✅ Versões reimportadas: {success_count}/{len(ALL_GREEK_VERSIONS)}")
    print(f"📊 Total de versículos: {total_imported:,}")
    print()
    
    if success_count == len(ALL_GREEK_VERSIONS):
        print("🎉 REIMPORTAÇÃO COMPLETA COM SUCESSO!")
    else:
        print("⚠️  REIMPORTAÇÃO CONCLUÍDA COM ALGUNS ERROS")

if __name__ == "__main__":
    main()
