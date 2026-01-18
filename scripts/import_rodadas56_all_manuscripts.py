#!/usr/bin/env python3
"""
RODADAS 5-6: Manuscritos Unciais e Minúsculos (TODOS)
Importa todos os 45 manuscritos históricos disponíveis
"""

import sys
import sqlite3
from pathlib import Path

# Adicionar diretório de scripts ao path
sys.path.insert(0, str(Path(__file__).parent))

from beta_code_converter import convert_file

# Configurações
UPLOAD_DIR = Path("/home/ubuntu/upload/Grego/Grego_Manuscritos")
DB_PATH = Path("/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db")

# Mapeamento completo de manuscritos
MANUSCRIPTS = [
    # === SINAITICUS (Códice Sinaítico - א) ===
    {"file": "m-01a_sinaiticus_morfologia.cat", "code": "SIN-01A-M", "name": "Sinaiticus 01a (Morfologia)", "category": "Manuscritos Unciais", "subcategory": "Com Morfologia", "has_morphology": True},
    {"file": "m-01a_sinaiticus.cat", "code": "SIN-01A", "name": "Sinaiticus 01a", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-01b_sinaiticus_morfologia.cat", "code": "SIN-01B-M", "name": "Sinaiticus 01b (Morfologia)", "category": "Manuscritos Unciais", "subcategory": "Com Morfologia", "has_morphology": True},
    {"file": "m-01b_sinaiticus.cat", "code": "SIN-01B", "name": "Sinaiticus 01b", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-01c_sinaiticus_morfologia.cat", "code": "SIN-01C-M", "name": "Sinaiticus 01c (Morfologia)", "category": "Manuscritos Unciais", "subcategory": "Com Morfologia", "has_morphology": True},
    {"file": "m-01c_sinaiticus.cat", "code": "SIN-01C", "name": "Sinaiticus 01c", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-01d_sinaiticus_morfologia.cat", "code": "SIN-01D-M", "name": "Sinaiticus 01d (Morfologia)", "category": "Manuscritos Unciais", "subcategory": "Com Morfologia", "has_morphology": True},
    {"file": "m-01d_sinaiticus.cat", "code": "SIN-01D", "name": "Sinaiticus 01d", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    
    # === ALEXANDRINUS (Códice Alexandrino - A) ===
    {"file": "m-02a_alexandrinus_morfologia.cat", "code": "ALEX-02A-M", "name": "Alexandrinus 02a (Morfologia)", "category": "Manuscritos Unciais", "subcategory": "Com Morfologia", "has_morphology": True},
    {"file": "m-02a_alexandrinus.cat", "code": "ALEX-02A", "name": "Alexandrinus 02a", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-02b_alexandrinus_morfologia.cat", "code": "ALEX-02B-M", "name": "Alexandrinus 02b (Morfologia)", "category": "Manuscritos Unciais", "subcategory": "Com Morfologia", "has_morphology": True},
    {"file": "m-02b_alexandrinus.cat", "code": "ALEX-02B", "name": "Alexandrinus 02b", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-02c_alexandrinus_morfologia.cat", "code": "ALEX-02C-M", "name": "Alexandrinus 02c (Morfologia)", "category": "Manuscritos Unciais", "subcategory": "Com Morfologia", "has_morphology": True},
    {"file": "m-02c_alexandrinus.cat", "code": "ALEX-02C", "name": "Alexandrinus 02c", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    
    # === VATICANUS (Códice Vaticano - B) ===
    {"file": "m-03a_vaticanus_Morlologia.cat", "code": "VAT-03A-M", "name": "Vaticanus 03a (Morfologia)", "category": "Manuscritos Unciais", "subcategory": "Com Morfologia", "has_morphology": True},
    {"file": "m-03a_vaticanus.cat", "code": "VAT-03A", "name": "Vaticanus 03a", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-03b_vaticanus_morfologia.cat", "code": "VAT-03B-M", "name": "Vaticanus 03b (Morfologia)", "category": "Manuscritos Unciais", "subcategory": "Com Morfologia", "has_morphology": True},
    {"file": "m-03b_vaticanus.cat", "code": "VAT-03B", "name": "Vaticanus 03b", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-03c_vaticanus_morfologia.cat", "code": "VAT-03C-M", "name": "Vaticanus 03c (Morfologia)", "category": "Manuscritos Unciais", "subcategory": "Com Morfologia", "has_morphology": True},
    {"file": "m-03c_vaticanus.cat", "code": "VAT-03C", "name": "Vaticanus 03c", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-03d_vaticanus_morfologia.cat", "code": "VAT-03D-M", "name": "Vaticanus 03d (Morfologia)", "category": "Manuscritos Unciais", "subcategory": "Com Morfologia", "has_morphology": True},
    {"file": "m-03d_vaticanus.cat", "code": "VAT-03D", "name": "Vaticanus 03d", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    
    # === EPHRAEMI RESCRIPTUS (C) ===
    {"file": "m-04a_ephraemi_rescriptus.cat", "code": "EPH-04A", "name": "Ephraemi Rescriptus 04a", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-04b_ephraemi_rescriptus.cat", "code": "EPH-04B", "name": "Ephraemi Rescriptus 04b", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-04c_ephraemi_rescriptus.cat", "code": "EPH-04C", "name": "Ephraemi Rescriptus 04c", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-04d_ephraemi_rescriptus.cat", "code": "EPH-04D", "name": "Ephraemi Rescriptus 04d", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    
    # === BEZAE (D) ===
    {"file": "m-05a_bezae.cat", "code": "BEZ-05A", "name": "Bezae 05a", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-05b_bezae.cat", "code": "BEZ-05B", "name": "Bezae 05b", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-05c_bezae.cat", "code": "BEZ-05C", "name": "Bezae 05c", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    
    # === CLAROMONTANUS (D₂) ===
    {"file": "m-06a_claromontanus.cat", "code": "CLA-06A", "name": "Claromontanus 06a", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-06b_claromontanus.cat", "code": "CLA-06B", "name": "Claromontanus 06b", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-06c_claromontanus.cat", "code": "CLA-06C", "name": "Claromontanus 06c", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-06d_claromontanus.cat", "code": "CLA-06D", "name": "Claromontanus 06d", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-06e_claromontanus.cat", "code": "CLA-06E", "name": "Claromontanus 06e", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    
    # === BOERNERIANUS (G) ===
    {"file": "m-012a_boernerianus.cat", "code": "BOE-012A", "name": "Boernerianus 012a", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-012b_boernerianus.cat", "code": "BOE-012B", "name": "Boernerianus 012b", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-012c_boernerianus.cat", "code": "BOE-012C", "name": "Boernerianus 012c", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    
    # === WASHINGTONIANUS (W) ===
    {"file": "m-032a_Whasingtonianus.cat", "code": "WASH-032A", "name": "Washingtonianus 032a", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-032b_Whasingtonianus.cat", "code": "WASH-032B", "name": "Washingtonianus 032b", "category": "Manuscritos Unciais", "subcategory": "Sem Morfologia", "has_morphology": False},
    
    # === MINÚSCULOS ===
    {"file": "m-1141a.cat", "code": "MIN-1141A", "name": "Minúsculo 1141a", "category": "Manuscritos Minúsculos", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-1141b.cat", "code": "MIN-1141B", "name": "Minúsculo 1141b", "category": "Manuscritos Minúsculos", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "m-1141c.cat", "code": "MIN-1141C", "name": "Minúsculo 1141c", "category": "Manuscritos Minúsculos", "subcategory": "Sem Morfologia", "has_morphology": False},
    
    # === TRADUÇÕES MODERNAS ===
    {"file": "mac_macedonian bible.cat", "code": "MAC", "name": "Bíblia Macedônia", "category": "Outros", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "met_metaglottisis_greek_nt_2004.cat", "code": "MET", "name": "Metaglottisis NT (2004)", "category": "Outros", "subcategory": "Sem Morfologia", "has_morphology": False},
    {"file": "mgi_mariera_peshitta NT_translation with footnotes.cat", "code": "MGI", "name": "Peshitta NT (Mariera)", "category": "Outros", "subcategory": "Sem Morfologia", "has_morphology": False},
]

def parse_reference(ref_str):
    """Parse referência bíblica"""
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

def create_or_get_version(cursor, version_info):
    """Cria ou obtém version_id"""
    cursor.execute("""
        SELECT version_id FROM text_versions 
        WHERE version_code = ?
    """, (version_info["code"],))
    
    result = cursor.fetchone()
    if result:
        return result[0]
    
    cursor.execute("""
        INSERT INTO text_versions (
            version_code, version_name, language_code, version_type,
            category, subcategory, has_morphology
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (
        version_info["code"],
        version_info["name"],
        "grc",
        "manuscript",
        version_info["category"],
        version_info["subcategory"],
        1 if version_info["has_morphology"] else 0
    ))
    
    return cursor.lastrowid

def import_version(cursor, version_info, progress_num, total):
    """Importa uma versão"""
    version_code = version_info["code"]
    filename = version_info["file"]
    
    print(f"[{progress_num:2}/{total}] {version_code:15}", end=" ", flush=True)
    
    # Criar ou obter version_id
    version_id = create_or_get_version(cursor, version_info)
    
    # Limpar dados antigos
    cursor.execute("DELETE FROM version_verses WHERE version_id = ?", (version_id,))
    
    # Converter arquivo
    input_file = UPLOAD_DIR / filename
    if not input_file.exists():
        print(f"❌ Arquivo não encontrado")
        return {"imported": 0, "ignored": 0, "errors": 1}
    
    output_file = Path(f"/tmp/{version_code}_converted.txt")
    morphology_file = Path(f"/tmp/{version_code}_morphology.json")
    
    try:
        convert_file(str(input_file), str(output_file), str(morphology_file))
    except Exception as e:
        print(f"❌ Erro: {e}")
        return {"imported": 0, "ignored": 0, "errors": 1}
    
    # Importar versículos
    imported = 0
    with open(output_file, 'r', encoding='utf-8') as f:
        for line in f:
            parts = line.strip().split(maxsplit=2)
            if len(parts) < 3:
                continue
            
            book_code, chapter, verse = parse_reference(f"{parts[0]} {parts[1]}")
            if not book_code:
                continue
            
            verse_id = get_verse_id(cursor, book_code, chapter, verse)
            if not verse_id:
                continue
            
            try:
                cursor.execute("""
                    INSERT INTO version_verses (version_id, verse_id, verse_text)
                    VALUES (?, ?, ?)
                """, (version_id, verse_id, parts[2]))
                imported += 1
            except:
                pass
    
    print(f"✅ {imported:,} versículos")
    return {"imported": imported, "ignored": 0, "errors": 0}

def main():
    """Função principal"""
    print("🎯 RODADAS 5-6: Manuscritos Unciais e Minúsculos (TODOS)")
    print("=" * 80)
    print(f"Total de manuscritos: {len(MANUSCRIPTS)}")
    print("=" * 80)
    print()
    
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    total_imported = 0
    success_count = 0
    
    for i, manuscript in enumerate(MANUSCRIPTS, 1):
        try:
            stats = import_version(cursor, manuscript, i, len(MANUSCRIPTS))
            conn.commit()
            
            if stats["imported"] > 0:
                total_imported += stats["imported"]
                success_count += 1
        except Exception as e:
            print(f"❌ Erro: {e}")
            conn.rollback()
    
    conn.close()
    
    print()
    print("=" * 80)
    print("RESUMO FINAL")
    print("=" * 80)
    print(f"✅ Manuscritos importados: {success_count}/{len(MANUSCRIPTS)}")
    print(f"📊 Total de versículos: {total_imported:,}")
    print()
    
    if success_count == len(MANUSCRIPTS):
        print("🎉 RODADAS 5-6 CONCLUÍDAS COM SUCESSO!")
    else:
        print("⚠️  RODADAS 5-6 CONCLUÍDAS COM ALGUNS ERROS")

if __name__ == "__main__":
    main()
