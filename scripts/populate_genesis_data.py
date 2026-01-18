#!/usr/bin/env python3
"""
Script para popular banco de dados com informações de Gênesis
Migra dados de JSON para SQLite3
"""

import sqlite3
import json
import os

# Caminhos
DB_PATH = "/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db"
BOOKS_INFO_JSON = "/home/ubuntu/bibleworks_saas/client/src/data/booksInfo.json"
OUTLINES_JSON = "/home/ubuntu/bibleworks_saas/client/src/data/bibleOutlines.json"

def populate_book_info(conn):
    """Popular tabela book_info com dados de Gênesis"""
    print("📚 Populando book_info com dados de Gênesis...")
    
    # Ler JSON
    with open(BOOKS_INFO_JSON, 'r', encoding='utf-8') as f:
        books_data = json.load(f)
    
    genesis_data = books_data.get("Genesis")
    if not genesis_data:
        print("❌ Dados de Gênesis não encontrados no JSON!")
        return False
    
    # Preparar dados para inserção
    identity = genesis_data.get("identity", {})
    authorship = genesis_data.get("authorship", {})
    context = genesis_data.get("context", {})
    structure = genesis_data.get("structure", {})
    theology = genesis_data.get("theology", {})
    characters = genesis_data.get("characters", {})
    geography = genesis_data.get("geography", {})
    intertextuality = genesis_data.get("intertextuality", {})
    textual_criticism = genesis_data.get("textualCriticism", {})
    difficult_passages = genesis_data.get("difficultPassages", {})
    applications = genesis_data.get("applications", {})
    
    # Inserir no banco
    cursor = conn.cursor()
    cursor.execute("""
        INSERT OR REPLACE INTO book_info (
            book_code,
            name_portuguese, name_english, name_original, abbreviation,
            testament, canonical_category, primary_genre, secondary_genres, literary_form,
            traditional_author, authorship_evidence, date_composition, date_evidence, purpose,
            historical_setting, political_context, social_context, religious_context,
            macro_structure, structural_turns, keywords, literary_patterns,
            central_themes, secondary_themes, doctrines, christology,
            main_characters, secondary_characters, nations_groups,
            mentioned_places, routes_journeys, theological_places,
            typology, prophecies, covenants, nt_citations,
            manuscripts, textual_variants,
            difficult_texts, controversies,
            central_message, practical_applications, warnings
        ) VALUES (
            'Gn',
            ?, ?, ?, ?,
            ?, ?, ?, ?, ?,
            ?, ?, ?, ?, ?,
            ?, ?, ?, ?,
            ?, ?, ?, ?,
            ?, ?, ?, ?,
            ?, ?, ?,
            ?, ?, ?,
            ?, ?, ?, ?,
            ?, ?,
            ?, ?,
            ?, ?, ?
        )
    """, (
        identity.get("namePT"), identity.get("nameEN"), identity.get("nameOriginal"), identity.get("abbreviation"),
        identity.get("testament"), identity.get("canonicalCategory"), identity.get("primaryGenre"), 
        json.dumps(identity.get("secondaryGenres", [])), identity.get("dominantForm"),
        authorship.get("authorTradition"), json.dumps(authorship.get("internalEvidence", []) + authorship.get("externalEvidence", [])), 
        authorship.get("dateRange"), authorship.get("dateTradition"), authorship.get("purpose"),
        context.get("historicalSetting"), context.get("politicalContext"), 
        context.get("socialContext"), context.get("religiousContext"),
        json.dumps(structure.get("macroStructure", [])), json.dumps(structure.get("structuralTurns", [])),
        json.dumps(structure.get("keywords", [])), json.dumps(structure.get("literaryPatterns", [])),
        json.dumps(theology.get("centralThemes", [])), json.dumps(theology.get("secondaryThemes", [])),
        json.dumps(theology.get("doctrines", [])), json.dumps(theology.get("christology", [])),
        json.dumps(characters.get("main", [])), json.dumps(characters.get("secondary", [])),
        json.dumps(characters.get("nationsGroups", [])),
        json.dumps(geography.get("mentionedPlaces", [])), json.dumps(geography.get("routesJourneys", [])),
        json.dumps(geography.get("theologicalPlaces", [])),
        json.dumps(intertextuality.get("typology", [])), json.dumps(intertextuality.get("prophecies", [])),
        json.dumps(intertextuality.get("covenants", [])), json.dumps(intertextuality.get("ntCitations", [])),
        json.dumps(textual_criticism.get("manuscripts", [])), json.dumps(textual_criticism.get("variants", [])),
        json.dumps(difficult_passages.get("difficultTexts", [])), json.dumps(difficult_passages.get("controversies", [])),
        applications.get("centralMessage"), json.dumps(applications.get("practicalApplications", [])),
        json.dumps(applications.get("warnings", []))
    ))
    
    conn.commit()
    print("✅ book_info populado com sucesso!")
    return True

def populate_book_outlines(conn):
    """Popular tabela book_outlines com outline de Gênesis"""
    print("🌳 Populando book_outlines com outline de Gênesis...")
    
    # Ler JSON
    with open(OUTLINES_JSON, 'r', encoding='utf-8') as f:
        outlines_data = json.load(f)
    
    genesis_outline = outlines_data.get("Genesis")
    if not genesis_outline:
        print("❌ Outline de Gênesis não encontrado no JSON!")
        return False
    
    cursor = conn.cursor()
    
    def insert_section(section, parent_id=None, level=1, order_index=0):
        """Inserir seção recursivamente"""
        # Parsear referência (objeto com start/end)
        ref = section.get("reference", {})
        start = ref.get("start", {})
        end = ref.get("end", {})
        
        start_chapter = start.get("chapter", 1)
        start_verse = start.get("verse", 1)
        end_chapter = end.get("chapter", 1)
        end_verse = end.get("verse", 1)
        
        # Inserir seção
        cursor.execute("""
            INSERT INTO book_outlines (
                book_code, parent_id, level, order_index,
                title, start_chapter, start_verse, end_chapter, end_verse
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            'Gn', parent_id, level, order_index,
            section.get("title"), start_chapter, start_verse, end_chapter, end_verse
        ))
        
        section_id = cursor.lastrowid
        
        # Inserir subseções recursivamente
        subsections = section.get("subsections", [])
        for i, subsection in enumerate(subsections):
            insert_section(subsection, parent_id=section_id, level=level+1, order_index=i)
    
    # Inserir todas as seções
    sections = genesis_outline.get("sections", [])
    for i, section in enumerate(sections):
        insert_section(section, parent_id=None, level=1, order_index=i)
    
    conn.commit()
    print("✅ book_outlines populado com sucesso!")
    return True

def main():
    print("🚀 Iniciando população do banco de dados...")
    print(f"📁 Banco: {DB_PATH}")
    print(f"📄 Books Info JSON: {BOOKS_INFO_JSON}")
    print(f"📄 Outlines JSON: {OUTLINES_JSON}")
    print()
    
    # Conectar ao banco
    conn = sqlite3.connect(DB_PATH)
    
    try:
        # Popular book_info
        if not populate_book_info(conn):
            print("❌ Falha ao popular book_info")
            return 1
        
        # Popular book_outlines
        if not populate_book_outlines(conn):
            print("❌ Falha ao popular book_outlines")
            return 1
        
        print()
        print("✅ Banco de dados populado com sucesso!")
        print("📊 Verificando dados inseridos...")
        
        # Verificar book_info
        cursor = conn.cursor()
        cursor.execute("SELECT COUNT(*) FROM book_info WHERE book_code = 'Gn'")
        count = cursor.fetchone()[0]
        print(f"   - book_info: {count} registro(s)")
        
        # Verificar book_outlines
        cursor.execute("SELECT COUNT(*) FROM book_outlines WHERE book_code = 'Gn'")
        count = cursor.fetchone()[0]
        print(f"   - book_outlines: {count} seção(ões)")
        
        return 0
        
    except Exception as e:
        print(f"❌ Erro: {e}")
        import traceback
        traceback.print_exc()
        return 1
    finally:
        conn.close()

if __name__ == "__main__":
    exit(main())
