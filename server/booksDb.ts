/**
 * Database helpers for books information and outlines
 */

import { getBibleDb } from "./bibleDb";

const db = getBibleDb();

export interface BookInfo {
  bookCode: string;
  identity: {
    namePT: string;
    nameEN: string;
    nameOriginal: string | null;
    abbreviation: string;
    testament: string;
    canonicalCategory: string;
    primaryGenre: string;
    secondaryGenres: string[];
    dominantForm: string | null;
  };
  authorship: {
    authorTradition: string | null;
    evidence: string[];
    dateRange: string | null;
    dateTradition: string | null;
    purpose: string | null;
  };
  context: {
    historicalSetting: string | null;
    politicalContext: string | null;
    socialContext: string | null;
    religiousContext: string | null;
  };
  structure: {
    macroStructure: any[];
    structuralTurns: any[];
    keywords: any[];
    literaryPatterns: any[];
  };
  theology: {
    centralThemes: any[];
    secondaryThemes: any[];
    doctrines: any[];
    christology: any[];
  };
  characters: {
    main: any[];
    secondary: any[];
    nationsGroups: any[];
  };
  geography: {
    mentionedPlaces: any[];
    routesJourneys: any[];
    theologicalPlaces: any[];
  };
  intertextuality: {
    typology: any[];
    prophecies: any[];
    covenants: any[];
    ntCitations: any[];
  };
  textualCriticism: {
    manuscripts: any[];
    variants: any[];
  };
  difficultPassages: {
    difficultTexts: any[];
    controversies: any[];
  };
  applications: {
    centralMessage: string | null;
    practicalApplications: any[];
    warnings: any[];
  };
}

export interface BookOutlineSection {
  outlineId: number;
  bookCode: string;
  parentId: number | null;
  level: number;
  orderIndex: number;
  title: string;
  reference: {
    start: { chapter: number; verse: number };
    end: { chapter: number; verse: number };
  };
  subsections?: BookOutlineSection[];
}

/**
 * Get detailed information about a book
 */
export function getBookInfo(bookCode: string): BookInfo | null {
  const row = db.prepare(
    `SELECT * FROM book_info WHERE book_code = ?`
  ).get(bookCode) as any;

  if (!row) return null;

  return {
    bookCode: row.book_code,
    identity: {
      namePT: row.name_portuguese,
      nameEN: row.name_english,
      nameOriginal: row.name_original,
      abbreviation: row.abbreviation,
      testament: row.testament,
      canonicalCategory: row.canonical_category,
      primaryGenre: row.primary_genre,
      secondaryGenres: JSON.parse(row.secondary_genres || "[]"),
      dominantForm: row.literary_form,
    },
    authorship: {
      authorTradition: row.traditional_author,
      evidence: JSON.parse(row.authorship_evidence || "[]"),
      dateRange: row.date_composition,
      dateTradition: row.date_evidence,
      purpose: row.purpose,
    },
    context: {
      historicalSetting: row.historical_setting,
      politicalContext: row.political_context,
      socialContext: row.social_context,
      religiousContext: row.religious_context,
    },
    structure: {
      macroStructure: JSON.parse(row.macro_structure || "[]"),
      structuralTurns: JSON.parse(row.structural_turns || "[]"),
      keywords: JSON.parse(row.keywords || "[]"),
      literaryPatterns: JSON.parse(row.literary_patterns || "[]"),
    },
    theology: {
      centralThemes: JSON.parse(row.central_themes || "[]"),
      secondaryThemes: JSON.parse(row.secondary_themes || "[]"),
      doctrines: JSON.parse(row.doctrines || "[]"),
      christology: JSON.parse(row.christology || "[]"),
    },
    characters: {
      main: JSON.parse(row.main_characters || "[]"),
      secondary: JSON.parse(row.secondary_characters || "[]"),
      nationsGroups: JSON.parse(row.nations_groups || "[]"),
    },
    geography: {
      mentionedPlaces: JSON.parse(row.mentioned_places || "[]"),
      routesJourneys: JSON.parse(row.routes_journeys || "[]"),
      theologicalPlaces: JSON.parse(row.theological_places || "[]"),
    },
    intertextuality: {
      typology: JSON.parse(row.typology || "[]"),
      prophecies: JSON.parse(row.prophecies || "[]"),
      covenants: JSON.parse(row.covenants || "[]"),
      ntCitations: JSON.parse(row.nt_citations || "[]"),
    },
    textualCriticism: {
      manuscripts: JSON.parse(row.manuscripts || "[]"),
      variants: JSON.parse(row.textual_variants || "[]"),
    },
    difficultPassages: {
      difficultTexts: JSON.parse(row.difficult_texts || "[]"),
      controversies: JSON.parse(row.controversies || "[]"),
    },
    applications: {
      centralMessage: row.central_message,
      practicalApplications: JSON.parse(row.practical_applications || "[]"),
      warnings: JSON.parse(row.warnings || "[]"),
    },
  };
}

/**
 * Get outline structure for a book
 */
export function getBookOutline(bookCode: string): BookOutlineSection[] {
  const rows = db.prepare(
    `SELECT * FROM book_outlines 
     WHERE book_code = ? 
     ORDER BY level, order_index`
  ).all(bookCode) as any[];

  if (!rows || rows.length === 0) return [];

  // Build hierarchical structure
  const sectionsMap = new Map<number, BookOutlineSection>();
  const rootSections: BookOutlineSection[] = [];

  // First pass: create all sections
  for (const row of rows) {
    const section: BookOutlineSection = {
      outlineId: row.outline_id,
      bookCode: row.book_code,
      parentId: row.parent_id,
      level: row.level,
      orderIndex: row.order_index,
      title: row.title,
      reference: {
        start: { chapter: row.start_chapter, verse: row.start_verse },
        end: { chapter: row.end_chapter, verse: row.end_verse },
      },
      subsections: [],
    };
    sectionsMap.set(section.outlineId, section);
  }

  // Second pass: build hierarchy
  for (const section of Array.from(sectionsMap.values())) {
    if (section.parentId === null) {
      rootSections.push(section);
    } else {
      const parent = sectionsMap.get(section.parentId);
      if (parent) {
        parent.subsections!.push(section);
      }
    }
  }

  return rootSections;
}
