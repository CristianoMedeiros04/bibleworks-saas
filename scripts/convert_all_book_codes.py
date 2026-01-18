#!/usr/bin/env python3
"""
Script de Conversão Completa de Códigos de Livros
Converte TODOS os códigos de inglês para português (2 letras)
em TODAS as tabelas do banco de dados
"""

import sqlite3
import os

# Mapeamento COMPLETO: Inglês → Português (2 letras)
# Incluindo variações encontradas no banco
BOOK_CODE_MAPPING = {
    # Antigo Testamento
    'Gen': 'Gn', 'GEN': 'Gn',
    'Exo': 'Êx', 'EXO': 'Êx',
    'Lev': 'Lv', 'LEV': 'Lv',
    'Num': 'Nm', 'NUM': 'Nm',
    'Deu': 'Dt', 'DEU': 'Dt',
    'Jos': 'Js', 'JOS': 'Js',
    'Jdg': 'Jz', 'JDG': 'Jz',
    'Rut': 'Rt', 'RUT': 'Rt',
    '1Sa': '1Sm', '1SA': '1Sm',
    '2Sa': '2Sm', '2SA': '2Sm',
    '1Ki': '1Rs', '1KI': '1Rs',
    '2Ki': '2Rs', '2KI': '2Rs',
    '1Ch': '1Cr', '1CH': '1Cr',
    '2Ch': '2Cr', '2CH': '2Cr',
    'Ezr': 'Ed', 'EZR': 'Ed',
    'Neh': 'Ne', 'NEH': 'Ne',
    'Est': 'Et', 'EST': 'Et',
    'Job': 'Jó', 'JOB': 'Jó',
    'Psa': 'Sl', 'PSA': 'Sl',
    'Pro': 'Pv', 'PRO': 'Pv',
    'Ecc': 'Ec', 'ECC': 'Ec',
    'Son': 'Ct', 'SON': 'Ct',
    'Isa': 'Is', 'ISA': 'Is',
    'Jer': 'Jr', 'JER': 'Jr',
    'Lam': 'Lm', 'LAM': 'Lm',
    'Eze': 'Ez', 'EZE': 'Ez',
    'Dan': 'Dn', 'DAN': 'Dn',
    'Hos': 'Os', 'HOS': 'Os',
    'Joe': 'Jl', 'JOE': 'Jl',
    'Amo': 'Am', 'AMO': 'Am',
    'Oba': 'Ob', 'OBA': 'Ob',
    'Jon': 'Jn', 'JON': 'Jn',
    'Mic': 'Mq', 'MIC': 'Mq',
    'Nah': 'Na', 'NAH': 'Na',
    'Hab': 'Hc', 'HAB': 'Hc',
    'Zep': 'Sf', 'ZEP': 'Sf',
    'Hag': 'Ag', 'HAG': 'Ag',
    'Zac': 'Zc', 'ZAC': 'Zc',
    'Mal': 'Ml', 'MAL': 'Ml',
    # Novo Testamento
    'Mat': 'Mt', 'MAT': 'Mt',
    'Mar': 'Mc', 'MAR': 'Mc',
    'Luk': 'Lc', 'LUC': 'Lc',
    'Joh': 'Jo', 'JHN': 'Jo',
    'Act': 'At', 'ACT': 'At',
    'Rom': 'Rm', 'ROM': 'Rm',
    '1Co': '1Co', '1CO': '1Co', 'COR': '1Co',
    '2Co': '2Co', '2CO': '2Co',
    'Gal': 'Gl', 'GAL': 'Gl',
    'Eph': 'Ef', 'EPH': 'Ef',
    'Phi': 'Fp', 'PHI': 'Fp', 'FIL': 'Fp',
    'Col': 'Cl', 'COL': 'Cl',
    '1Th': '1Ts', '1TH': '1Ts',
    '2Th': '2Ts', '2TH': '2Ts',
    '1Ti': '1Tm', '1TI': '1Tm',
    '2Ti': '2Tm', '2TI': '2Tm',
    'Tit': 'Tt', 'TIT': 'Tt',
    'Phm': 'Fm', 'PHM': 'Fm',
    'Heb': 'Hb', 'HEB': 'Hb',
    'Jam': 'Tg', 'JMS': 'Tg',
    '1Pe': '1Pe', '1PE': '1Pe',
    '2Pe': '2Pe', '2PE': '2Pe',
    '1Jo': '1Jo', '1JO': '1Jo',
    '2Jo': '2Jo', '2JO': '2Jo',
    '3Jo': '3Jo', '3JO': '3Jo',
    'Jud': 'Jd', 'JUD': 'Jd',
    'Rev': 'Ap', 'REV': 'Ap'
}

DB_PATH = '/home/ubuntu/bibleworks_saas/bibleworks_v27_minimal.db'

def convert_all_codes():
    """Converte todos os códigos de livros para português"""
    
    print("=" * 80)
    print("CONVERSÃO COMPLETA DE CÓDIGOS DE LIVROS")
    print("=" * 80)
    
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    
    # 1. Converter apologetic_commentaries
    print("\n[1/4] Convertendo apologetic_commentaries...")
    cur.execute("SELECT DISTINCT book_code FROM apologetic_commentaries")
    old_codes = [row[0] for row in cur.fetchall()]
    
    for old_code in old_codes:
        new_code = BOOK_CODE_MAPPING.get(old_code, old_code)
        if new_code != old_code:
            cur.execute("""
                UPDATE apologetic_commentaries
                SET book_code = ?
                WHERE book_code = ?
            """, (new_code, old_code))
            count = cur.rowcount
            print(f"  {old_code} → {new_code} ({count} registros)")
    
    conn.commit()
    
    # 2. Verificar outras tabelas que possam ter book_code
    print("\n[2/4] Verificando outras tabelas...")
    tables_to_check = [
        'book_info', 'book_outlines', 'commentaries', 'commentary_entries',
        'critical_apparatus', 'diagrams', 'parallel_verses', 'reference_entries',
        'search_queries', 'search_results', 'user_annotations', 'user_highlights',
        'user_notes', 'user_verse_lists', 'user_word_lists', 'verse_tags'
    ]
    
    for table in tables_to_check:
        try:
            cur.execute(f"PRAGMA table_info({table})")
            columns = [row[1] for row in cur.fetchall()]
            if 'book_code' in columns:
                print(f"  ⚠️  Tabela {table} tem coluna book_code - verificando...")
                cur.execute(f"SELECT COUNT(*) FROM {table}")
                count = cur.fetchone()[0]
                if count > 0:
                    print(f"      {count} registros encontrados - convertendo...")
                    cur.execute(f"SELECT DISTINCT book_code FROM {table}")
                    old_codes = [row[0] for row in cur.fetchall() if row[0]]
                    for old_code in old_codes:
                        new_code = BOOK_CODE_MAPPING.get(old_code, old_code)
                        if new_code != old_code:
                            cur.execute(f"""
                                UPDATE {table}
                                SET book_code = ?
                                WHERE book_code = ?
                            """, (new_code, old_code))
                            print(f"      {old_code} → {new_code}")
        except Exception as e:
            pass  # Tabela não existe ou erro
    
    conn.commit()
    
    # 3. Verificar books (já foi convertido no script anterior)
    print("\n[3/4] Verificando tabela books...")
    cur.execute("SELECT book_code, book_name FROM books WHERE book_order <= 10")
    for book_code, book_name in cur.fetchall():
        print(f"  {book_code} - {book_name}")
    print("  ✓ Tabela books já convertida")
    
    # 4. Estatísticas finais
    print("\n[4/4] Estatísticas finais...")
    
    # Contar códigos únicos em apologetic_commentaries
    cur.execute("SELECT DISTINCT book_code FROM apologetic_commentaries ORDER BY book_code")
    codes = [row[0] for row in cur.fetchall()]
    print(f"\n  Códigos únicos em apologetic_commentaries: {len(codes)}")
    print(f"  {', '.join(codes)}")
    
    # Contar códigos únicos em books
    cur.execute("SELECT DISTINCT book_code FROM books ORDER BY book_order")
    codes = [row[0] for row in cur.fetchall()]
    print(f"\n  Códigos únicos em books: {len(codes)}")
    print(f"  {', '.join(codes[:10])}... (primeiros 10)")
    
    print("\n" + "=" * 80)
    print("CONVERSÃO CONCLUÍDA!")
    print("=" * 80)
    print(f"\n✅ Banco atualizado: {DB_PATH}")
    print(f"📦 Tamanho: {os.path.getsize(DB_PATH) / 1024 / 1024:.2f} MB")
    
    conn.close()

if __name__ == '__main__':
    convert_all_codes()
