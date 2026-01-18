#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
RODADA 2: Importação de Targumim e Peshitta com Morfologia
Total: 6 versões, 108.360 versículos
"""

import sys
import os
import sqlite3
import json
from pathlib import Path

# Adicionar diretório de scripts ao path
sys.path.append(str(Path(__file__).parent))

from hebrew_converter_v2 import convert_line

# Configurações
BASE_DIR = Path("/home/ubuntu/upload/Hebraico_new/Hebraico")
DB_PATH = Path("/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db")

# Arquivos da Rodada 2
FILES = [
    {
        "path": "tam targumim (aramaic ot) (morphology).cat",
        "code": "TAM",
        "name": "Targumim Aramaico (AT) com Morfologia",
        "language": "arc",  # Aramaico
        "category": "Targumim",
        "subcategory": "Com Morfologia"
    },
    {
        "path": "cgm targum cairo-geniza morphology.cat",
        "code": "CGM",
        "name": "Targum Cairo-Geniza com Morfologia",
        "language": "arc",
        "category": "Targumim",
        "subcategory": "Com Morfologia"
    },
    {
        "path": "nfm targum neofiti morphology.cat",
        "code": "NFM",
        "name": "Targum Neofiti com Morfologia",
        "language": "arc",
        "category": "Targumim",
        "subcategory": "Com Morfologia"
    },
    {
        "path": "pjm targum pseudo-jonathan morphology.cat",
        "code": "PJM",
        "name": "Targum Pseudo-Jonathan com Morfologia",
        "language": "arc",
        "category": "Targumim",
        "subcategory": "Com Morfologia"
    },
    {
        "path": "pem magera peshitta morphology (2006).cat",
        "code": "PEM",
        "name": "Peshitta Magera (2006) com Morfologia",
        "language": "syr",  # Siríaco
        "category": "Peshitta",
        "subcategory": "Com Morfologia"
    },
    {
        "path": "pmh magiera peshitta morphology (hebrew font).cat",
        "code": "PMH",
        "name": "Peshitta Magiera (Fonte Hebraica) com Morfologia",
        "language": "syr",
        "category": "Peshitta",
        "subcategory": "Com Morfologia"
    }
]

# Função process_line removida - usando convert_line diretamente

def import_version(conn, file_info):
    """Importa uma versão completa"""
    file_path = BASE_DIR / file_info['path']
    
    if not file_path.exists():
        print(f"❌ Arquivo não encontrado: {file_path}")
        return 0
    
    print(f"\n{'='*80}")
    print(f"📖 Importando: {file_info['name']} ({file_info['code']})")
    print(f"{'='*80}")
    
    # 1. Registrar versão na tabela text_versions
    cursor = conn.cursor()
    cursor.execute("""
        INSERT OR REPLACE INTO text_versions 
        (version_code, version_name, language_code, version_type, has_morphology, category, subcategory)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (
        file_info['code'],
        file_info['name'],
        file_info['language'],
        'Original',  # version_type
        1,  # has_morphology = True
        file_info['category'],
        file_info['subcategory']
    ))
    
    # 2. Limpar versículos anteriores desta versão
    cursor.execute("DELETE FROM version_verses WHERE version_code = ?", (file_info['code'],))
    
    # 3. Processar arquivo
    verses_imported = 0
    verses_failed = 0
    
    with open(file_path, 'r', encoding='utf-8') as f:
        for line_num, line in enumerate(f, 1):
            # Converter linha completa
            result = convert_line(line)
            
            if result and result['text']:
                # Parse referência
                try:
                    ref = result['reference']
                    book_chapter, verse = ref.rsplit(':', 1)
                    book, chapter = book_chapter.rsplit(' ', 1)
                    
                    # Inserir versículo
                    cursor.execute("""
                        INSERT INTO version_verses 
                        (version_code, book, chapter, verse, text, morphology_json)
                        VALUES (?, ?, ?, ?, ?, ?)
                    """, (
                        file_info['code'],
                        book,
                        int(chapter),
                        int(verse),
                        result['text'],
                        json.dumps(result['morphology'], ensure_ascii=False) if result['morphology'] else None
                    ))
                    verses_imported += 1
                except Exception as e:
                    verses_failed += 1
            else:
                verses_failed += 1
            
            # Progresso a cada 1000 versículos
            if line_num % 1000 == 0:
                print(f"   Processadas {line_num:,} linhas... ({verses_imported:,} importados)")
    
    conn.commit()
    
    print(f"\n✅ Importação concluída!")
    print(f"   📊 Versículos importados: {verses_imported:,}")
    if verses_failed > 0:
        print(f"   ⚠️  Versículos com falha: {verses_failed:,}")
    
    return verses_imported

def main():
    """Função principal"""
    print("╔" + "="*78 + "╗")
    print("║" + " "*78 + "║")
    print("║" + "  RODADA 2: Targumim e Peshitta com Morfologia".center(78) + "║")
    print("║" + " "*78 + "║")
    print("╚" + "="*78 + "╝")
    
    # Conectar ao banco
    conn = sqlite3.connect(DB_PATH)
    
    total_verses = 0
    
    # Importar cada versão
    for file_info in FILES:
        verses = import_version(conn, file_info)
        total_verses += verses
    
    conn.close()
    
    # Relatório final
    print("\n" + "="*80)
    print("🎉 RODADA 2 CONCLUÍDA!")
    print("="*80)
    print(f"✅ Versões importadas: {len(FILES)}")
    print(f"✅ Total de versículos: {total_verses:,}")
    print(f"✅ Idiomas: Aramaico (4 versões), Siríaco (2 versões)")
    print("\n📂 Organização:")
    print("   📖 Aramaico")
    print("      └── Targumim → Com Morfologia (4 versões)")
    print("   📖 Siríaco")
    print("      └── Peshitta → Com Morfologia (2 versões)")
    print("\n🔜 Próximo: RODADA 3 (Textos com Cantilação)")
    print("="*80)

if __name__ == "__main__":
    main()
