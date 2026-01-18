import json
import sqlite3

# 1. Ler nomes do banco de dados
db = sqlite3.connect('bibleworks_complete_v2.1.db')
cursor = db.cursor()
cursor.execute("SELECT book_code, book_name FROM books WHERE book_id <= 66 ORDER BY book_id")
db_books = {row[1]: row[0] for row in cursor.fetchall()}
db.close()

# 2. Ler nomes do JSON
with open('client/src/data/bibleOutlines.json', 'r', encoding='utf-8') as f:
    json_data = json.load(f)
json_books = list(json_data.keys())

# 3. Mapeamento do código (extraído do BookOutlineTab.tsx)
mapping = {
    "Gênesis": "Genesis",
    "Êxodo": "Exodus",
    "Levítico": "Leviticus",
    "Números": "Numbers",
    "Deuteronômio": "Deuteronomy",
    "Josué": "Joshua",
    "Juízes": "Judges",
    "Rute": "Ruth",
    "1 Samuel": "1 Samuel",
    "2 Samuel": "2 Samuel",
    "1 Reis": "1 Kings",
    "2 Reis": "2 Kings",
    "1 Crônicas": "1 Chronicles",
    "2 Crônicas": "2 Chronicles",
    "Esdras": "Ezra",
    "Neemias": "Nehemiah",
    "Ester": "Esther",
    "Jó": "Job",
    "Salmos": "Psalms",
    "Provérbios": "Proverbs",
    "Eclesiastes": "Ecclesiastes",
    "Cântico dos Cânticos": "Song of Solomon",
    "Isaías": "Isaiah",
    "Jeremias": "Jeremiah",
    "Lamentações": "Lamentations",
    "Ezequiel": "Ezekiel",
    "Daniel": "Daniel",
    "Oséias": "Hosea",
    "Joel": "Joel",
    "Amós": "Amos",
    "Obadias": "Obadiah",
    "Jonas": "Jonah",
    "Miqueias": "Micah",
    "Naum": "Nahum",
    "Habacuque": "Habakkuk",
    "Sofonias": "Zephaniah",
    "Ageu": "Haggai",
    "Zacarias": "Zechariah",
    "Malaquias": "Malachi",
    "Mateus": "Matthew",
    "Marcos": "Mark",
    "Lucas": "Luke",
    "João": "John",
    "Atos": "Acts",
    "Romanos": "Romans",
    "1 Coríntios": "1 Corinthians",
    "2 Coríntios": "2 Corinthians",
    "Gálatas": "Galatians",
    "Efésios": "Ephesians",
    "Filipenses": "Philippians",
    "Colossenses": "Colossians",
    "1 Tessalonicenses": "1 Thessalonians",
    "2 Tessalonicenses": "2 Thessalonians",
    "1 Timóteo": "1 Timothy",
    "2 Timóteo": "2 Timothy",
    "Tito": "Titus",
    "Filemon": "Philemon",
    "Hebreus": "Hebrews",
    "Tiago": "James",
    "1 Pedro": "1 Peter",
    "2 Pedro": "2 Peter",
    "1 João": "1 John",
    "2 João": "2 John",
    "3 João": "3 John",
    "Judas": "Jude",
    "Apocalipse": "Revelation",
}

print("=" * 80)
print("COMPARAÇÃO DE NOMES DE LIVROS")
print("=" * 80)

print(f"\nTotal no banco (66 canônicos): {len(db_books)}")
print(f"Total no JSON: {len(json_books)}")
print(f"Total no mapeamento: {len(mapping)}")

print("\n" + "=" * 80)
print("VERIFICANDO CADA LIVRO DO BANCO")
print("=" * 80)

errors = []
for i, (db_name, book_code) in enumerate(sorted(db_books.items()), 1):
    # Verificar se existe no mapeamento
    if db_name not in mapping:
        errors.append(f"❌ {i}. {db_name} ({book_code}) - NÃO ESTÁ NO MAPEAMENTO")
        continue
    
    # Pegar nome em inglês do mapeamento
    english_name = mapping[db_name]
    
    # Verificar se existe no JSON
    if english_name not in json_books:
        errors.append(f"❌ {i}. {db_name} → {english_name} - NÃO ESTÁ NO JSON")
        continue
    
    print(f"✓ {i}. {db_name} → {english_name}")

if errors:
    print("\n" + "=" * 80)
    print("PROBLEMAS ENCONTRADOS:")
    print("=" * 80)
    for error in errors:
        print(error)
else:
    print("\n✅ TODOS OS 66 LIVROS ESTÃO CORRETAMENTE MAPEADOS!")

