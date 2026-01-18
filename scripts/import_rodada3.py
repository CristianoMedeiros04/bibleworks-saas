#!/usr/bin/env python3
"""
Script de Importação - RODADA 3: Textos Bizantinos e Textus Receptus
Importa 8 versões gregas bizantinas e Textus Receptus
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

# Definição das versões da RODADA 3
VERSIONS_RODADA3 = [
    {
        "file": "stm_stephanus_1550_morfologia.cat",
        "code": "STE-M",
        "name": "Stephanus 1550 (Textus Receptus)",
        "category": "Textos Bizantinos (NT)",
        "subcategory": "Com Morfologia",
        "display_order": 100,
    },
    {
        "file": "ste_stephanus_nt(1550)_text.cat",
        "code": "STE",
        "name": "Stephanus 1550 (Texto)",
        "category": "Textos Bizantinos (NT)",
        "subcategory": "Sem Morfologia",
        "display_order": 101,
    },
    {
        "file": "scm_scrivenere_nt(1894)_morfologia.cat",
        "code": "SCR-M",
        "name": "Scrivener 1894 (Textus Receptus)",
        "category": "Textos Bizantinos (NT)",
        "subcategory": "Com Morfologia",
        "display_order": 110,
    },
    {
        "file": "scr_scrivener_rt(1894)_text.cat",
        "code": "SCR",
        "name": "Scrivener 1894 (Texto)",
        "category": "Textos Bizantinos (NT)",
        "subcategory": "Sem Morfologia",
        "display_order": 111,
    },
    {
        "file": "bft_byzantine_NT(RP 1995)_Text.cat",
        "code": "BYZ-RP",
        "name": "Robinson-Pierpont 1995 (Bizantino)",
        "category": "Textos Bizantinos (NT)",
        "subcategory": "Sem Morfologia",
        "display_order": 120,
    },
    {
        "file": "wft_byzantine_nt(RP1995)_text.cat",
        "code": "BYZ-RP2",
        "name": "Robinson-Pierpont 1995 v2 (Bizantino)",
        "category": "Textos Bizantinos (NT)",
        "subcategory": "Sem Morfologia",
        "display_order": 121,
    },
    {
        "file": "bgnt_family_35_based_byzantine_greek_nt(CSPMT).cat",
        "code": "FAM35",
        "name": "Família 35 (Bizantino CSPMT)",
        "category": "Textos Bizantinos (NT)",
        "subcategory": "Sem Morfologia",
        "display_order": 130,
    },
    {
        "file": "goc_greek_orthodox_church_nt.cat",
        "code": "GOC",
        "name": "Igreja Ortodoxa Grega",
        "category": "Textos Bizantinos (NT)",
        "subcategory": "Sem Morfologia",
        "display_order": 140,
    },
]

def get_or_create_version(cursor, version_info):
    """Obtém ou cria uma versão no banco de dados"""
    cursor.execute("""
        SELECT version_id FROM text_versions 
        WHERE version_code = ?
    """, (version_info["code"],))
    
    result = cursor.fetchone()
    if result:
        version_id = result[0]
        # Atualizar informações
        cursor.execute("""
            UPDATE text_versions 
            SET version_name = ?,
                category = ?,
                subcategory = ?,
                display_order = ?
            WHERE version_id = ?
        """, (
            version_info["name"],
            version_info["category"],
            version_info["subcategory"],
            version_info["display_order"],
            version_id
        ))
        return version_id
    else:
        # Criar nova versão
        cursor.execute("""
            INSERT INTO text_versions (
                version_code, version_name, language_code, version_type,
                has_morphology, has_strong_codes, encoding,
                category, subcategory, display_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            version_info["code"],
            version_info["name"],
            "grc",  # Grego
            "byzantine",  # Tipo bizantino
            "Com Morfologia" in version_info["subcategory"],
            False,
            "UTF-8",
            version_info["category"],
            version_info["subcategory"],
            version_info["display_order"]
        ))
        return cursor.lastrowid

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

def import_version(cursor, version_info):
    """Importa uma versão bíblica"""
    print("=" * 80)
    print(f"Importando: {version_info['name']} ({version_info['code']})")
    print(f"Categoria: {version_info['category']} → {version_info['subcategory']}")
    print("=" * 80)
    
    # Obter ou criar versão
    version_id = get_or_create_version(cursor, version_info)
    print(f"✅ Version ID: {version_id}")
    
    # Limpar dados antigos desta versão
    cursor.execute("DELETE FROM version_verses WHERE version_id = ?", (version_id,))
    
    # Converter arquivo
    input_file = UPLOAD_DIR / version_info["file"]
    if not input_file.exists():
        print(f"❌ Arquivo não encontrado: {input_file}")
        return {"imported": 0, "ignored": 0, "errors": 1}
    
    print(f"📖 Processando arquivo: {version_info['file']}")
    
    output_file = Path(f"/tmp/{version_info['code']}_converted.txt")
    morphology_file = Path(f"/tmp/{version_info['code']}_morphology.json")
    
    try:
        stats = convert_file(str(input_file), str(output_file), str(morphology_file))
        print(f"✅ Encoding detectado: {stats['encoding']}")
    except Exception as e:
        print(f"❌ Erro na conversão: {e}")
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
    print("🚀 INICIANDO RODADA 3: Textos Bizantinos e Textus Receptus")
    print("=" * 80)
    print(f"Total de versões: {len(VERSIONS_RODADA3)}")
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
    
    # Importar cada versão
    for version_info in VERSIONS_RODADA3:
        try:
            stats = import_version(cursor, version_info)
            conn.commit()
            
            total_imported += stats["imported"]
            total_ignored += stats["ignored"]
            total_errors += stats["errors"]
            
            if stats["imported"] > 0:
                success_count += 1
            
            print()
        except Exception as e:
            print(f"❌ Erro fatal ao importar {version_info['code']}: {e}")
            conn.rollback()
            print()
    
    conn.close()
    
    # Resumo final
    print("=" * 80)
    print("RESUMO FINAL")
    print("=" * 80)
    print(f"✅ Versões importadas com sucesso: {success_count}/{len(VERSIONS_RODADA3)}")
    print(f"❌ Versões com erro: {len(VERSIONS_RODADA3) - success_count}/{len(VERSIONS_RODADA3)}")
    print(f"📊 Total de versículos importados: {total_imported:,}")
    print(f"⏭️  Total de versículos ignorados: {total_ignored:,}")
    print(f"❌ Total de erros: {total_errors}")
    print()
    
    if success_count == len(VERSIONS_RODADA3):
        print("🎉 RODADA 3 CONCLUÍDA COM SUCESSO!")
    else:
        print("⚠️  RODADA 3 CONCLUÍDA COM ALGUNS ERROS")

if __name__ == "__main__":
    main()
