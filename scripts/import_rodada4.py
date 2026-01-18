#!/usr/bin/env python3
"""
RODADA 4: Textos Combinados BGM (AT+NT Completo)
Importa Bíblia grega completa (Gênesis → Apocalipse) com e sem morfologia
"""

import sys
import sqlite3
from pathlib import Path

# Adicionar diretório de scripts ao path
sys.path.insert(0, str(Path(__file__).parent))

from beta_code_converter import convert_file

# Configurações
UPLOAD_DIR = Path("/home/ubuntu/upload/Grego/Grego_Textos_Críticos")
DB_PATH = Path("/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db")

# Versões da RODADA 4
RODADA4_VERSIONS = [
    {
        "file": "bgm_na28+lxx(rahlfs)_Morfologia.cat",
        "code": "BGM",
        "name": "BGM (NA28 + LXX Rahlfs)",
        "description": "Texto Combinado: Novo Testamento (NA28) + Antigo Testamento (LXX Rahlfs) com morfologia completa",
        "category": "Textos Combinados (AT+NT)",
        "subcategory": "Com Morfologia",
        "has_morphology": True
    },
    {
        "file": "bgt_na28nt+lxx(halfs)_text.cat",
        "code": "BGT",
        "name": "BGT (NA28 + LXX Rahlfs-Hanhart)",
        "description": "Texto Combinado: Novo Testamento (NA28) + Antigo Testamento (LXX Rahlfs-Hanhart) sem morfologia",
        "category": "Textos Combinados (AT+NT)",
        "subcategory": "Sem Morfologia",
        "has_morphology": False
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

def create_or_get_version(cursor, version_info):
    """Cria ou obtém version_id"""
    # Verificar se versão já existe
    cursor.execute("""
        SELECT version_id FROM text_versions 
        WHERE version_code = ?
    """, (version_info["code"],))
    
    result = cursor.fetchone()
    if result:
        return result[0]
    
    # Criar nova versão
    cursor.execute("""
        INSERT INTO text_versions (
            version_code, version_name, language_code, version_type,
            category, subcategory, has_morphology
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (
        version_info["code"],
        version_info["name"],
        "grc",  # Grego
        "original",  # version_type
        version_info["category"],
        version_info["subcategory"],
        1 if version_info["has_morphology"] else 0
    ))
    
    return cursor.lastrowid

def import_version(cursor, version_info):
    """Importa uma versão bíblica"""
    version_code = version_info["code"]
    filename = version_info["file"]
    
    print("=" * 80)
    print(f"Importando: {version_info['name']} ({version_code})")
    print(f"Categoria: {version_info['category']} → {version_info['subcategory']}")
    print("=" * 80)
    
    # Criar ou obter version_id
    version_id = create_or_get_version(cursor, version_info)
    print(f"✅ Version ID: {version_id}")
    
    # Limpar dados antigos desta versão
    cursor.execute("DELETE FROM version_verses WHERE version_id = ?", (version_id,))
    
    # Converter arquivo
    input_file = UPLOAD_DIR / filename
    if not input_file.exists():
        print(f"❌ Arquivo não encontrado: {filename}")
        return {"imported": 0, "ignored": 0, "errors": 1}
    
    output_file = Path(f"/tmp/{version_code}_converted.txt")
    morphology_file = Path(f"/tmp/{version_code}_morphology.json")
    
    print(f"📖 Processando arquivo: {filename}")
    
    try:
        # Detectar encoding
        encodings = ['utf-8', 'latin-1', 'cp1252']
        detected_encoding = None
        
        for enc in encodings:
            try:
                with open(input_file, 'r', encoding=enc) as f:
                    f.read()
                detected_encoding = enc
                break
            except UnicodeDecodeError:
                continue
        
        if not detected_encoding:
            print(f"❌ Não foi possível detectar encoding do arquivo")
            return {"imported": 0, "ignored": 0, "errors": 1}
        
        print(f"✅ Encoding detectado: {detected_encoding}")
        
        # Converter
        stats = convert_file(str(input_file), str(output_file), str(morphology_file))
        
    except Exception as e:
        print(f"❌ Erro na conversão: {e}")
        return {"imported": 0, "ignored": 0, "errors": 1}
    
    # Importar versículos
    imported = 0
    ignored = 0
    errors = 0
    
    with open(output_file, 'r', encoding='utf-8') as f:
        for line_num, line in enumerate(f, 1):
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
                
                # Progresso a cada 1000 versículos
                if imported % 1000 == 0:
                    print(f"  ⏳ Importados: {imported:,} versículos...")
                    
            except Exception as e:
                errors += 1
    
    # Estatísticas finais
    print("📊 Estatísticas:")
    print(f"  ✅ Importados: {imported:,} versículos")
    print(f"  ⏭️  Ignorados: {ignored:,} versículos")
    print(f"  ❌ Erros: {errors}")
    
    return {"imported": imported, "ignored": ignored, "errors": errors}

def main():
    """Função principal"""
    print("🎯 RODADA 4: Textos Combinados BGM (AT+NT Completo)")
    print("=" * 80)
    print(f"Total de versões: {len(RODADA4_VERSIONS)}")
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
    error_count = 0
    
    # Importar cada versão
    for version_info in RODADA4_VERSIONS:
        try:
            stats = import_version(cursor, version_info)
            conn.commit()
            
            total_imported += stats["imported"]
            total_ignored += stats["ignored"]
            total_errors += stats["errors"]
            
            if stats["errors"] == 0 and stats["imported"] > 0:
                success_count += 1
            else:
                error_count += 1
                
        except Exception as e:
            print(f"❌ Erro fatal: {e}")
            conn.rollback()
            error_count += 1
        
        print()
    
    conn.close()
    
    # Resumo final
    print("=" * 80)
    print("RESUMO FINAL")
    print("=" * 80)
    print(f"✅ Versões importadas com sucesso: {success_count}/{len(RODADA4_VERSIONS)}")
    print(f"❌ Versões com erro: {error_count}/{len(RODADA4_VERSIONS)}")
    print(f"📊 Total de versículos importados: {total_imported:,}")
    print(f"⏭️  Total de versículos ignorados: {total_ignored:,}")
    print(f"❌ Total de erros: {total_errors}")
    print()
    
    if success_count == len(RODADA4_VERSIONS):
        print("🎉 RODADA 4 CONCLUÍDA COM SUCESSO!")
    else:
        print("⚠️  RODADA 4 CONCLUÍDA COM ALGUNS ERROS")

if __name__ == "__main__":
    main()
