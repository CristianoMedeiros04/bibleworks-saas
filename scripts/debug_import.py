#!/usr/bin/env python3
"""Script para debugar importação de BHS"""

import json
import sqlite3
from pathlib import Path

# Caminhos
db_path = Path('/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db')
json_path = Path('/home/ubuntu/upload/Textos_Greek_e_Hebrew/textos_criticos_hebraico/BHS_Hebrew_OT.json')

# Carregar JSON
with open(json_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

# Conectar ao banco
conn = sqlite3.connect(str(db_path))
cursor = conn.cursor()

# Verificar primeiros 10 versículos de Gênesis
print("Verificando primeiros 10 versículos de Gênesis no JSON:")
gen_verses = [v for v in data['verses'] if v['book'] == 'Gen'][:10]

for v in gen_verses:
    ref = v['reference']
    
    # Verificar se existe no banco
    cursor.execute('SELECT verse_id FROM verses WHERE verse_reference = ?', (ref,))
    result = cursor.fetchone()
    
    if result:
        verse_id = result[0]
        print(f"✅ {ref} - verse_id: {verse_id} (existe no banco)")
        
        # Verificar se já foi importado para BHS
        cursor.execute('''
            SELECT vv.verse_text 
            FROM version_verses vv 
            JOIN text_versions tv ON vv.version_id = tv.version_id 
            WHERE tv.version_code = 'BHS' AND vv.verse_id = ?
        ''', (verse_id,))
        bhs_result = cursor.fetchone()
        
        if bhs_result:
            print(f"   📖 BHS já tem este versículo: {bhs_result[0][:50]}...")
        else:
            print(f"   ❌ BHS NÃO tem este versículo")
    else:
        print(f"❌ {ref} - NÃO existe no banco de verses")

conn.close()
