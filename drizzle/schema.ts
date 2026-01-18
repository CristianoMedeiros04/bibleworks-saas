import { integer, text, sqliteTable, index } from "drizzle-orm/sqlite-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = sqliteTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: integer("id").primaryKey({ autoIncrement: true }),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: text("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: text("email", { length: 320 }),
  loginMethod: text("loginMethod", { length: 64 }),
  role: text("role", { enum: ["user", "admin"] }).default("user").notNull(),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
  lastSignedIn: integer("lastSignedIn", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Cross-references table - Treasury of Scripture Knowledge
 * Contains 865,898 biblical cross-references
 */
export const crossReferences = sqliteTable("cross_references", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fromBook: text("from_book", { length: 64 }).notNull(),
  fromChapter: integer("from_chapter").notNull(),
  fromVerse: integer("from_verse").notNull(),
  toBook: text("to_book", { length: 64 }).notNull(),
  toChapter: integer("to_chapter").notNull(),
  toVerseStart: integer("to_verse_start").notNull(),
  toVerseEnd: integer("to_verse_end").notNull(),
  votes: integer("votes").default(0),
});

export type CrossReference = typeof crossReferences.$inferSelect;
export type InsertCrossReference = typeof crossReferences.$inferInsert;

/**
 * Critical Apparatus table - Multiple sources (Metzger, NA28, UBS5, etc.)
 * Contains textual variants and commentary for biblical manuscripts
 */
export const criticalApparatus = sqliteTable(
  "critical_apparatus",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    apparatusType: text("apparatus_type", { length: 50 }).notNull(), // 'metzger', 'na28', 'ubs5', etc.
    book: text("book", { length: 50 }).notNull(), // English book name
    chapter: integer("chapter").notNull(),
    verse: integer("verse").notNull(),
    verseEnd: integer("verse_end"), // For ranges like 5:4-5
    greekText: text("greek_text"), // Greek variant text
    rating: text("rating", { length: 10 }), // {A}, {B}, {C}, etc.
    commentary: text("commentary").notNull(), // HTML commentary
    refId: text("ref_id", { length: 50 }), // Original reference ID (e.g., ref13)
    createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  },
  (table) => ({
    apparatusIdx: index("apparatus_idx").on(table.apparatusType, table.book, table.chapter, table.verse),
    bookChapterIdx: index("book_chapter_idx").on(table.book, table.chapter),
  })
);

export type CriticalApparatus = typeof criticalApparatus.$inferSelect;
export type InsertCriticalApparatus = typeof criticalApparatus.$inferInsert;

/**
 * Apologetic Categories table
 * Main categories for apologetic commentaries (9 categories)
 */
export const apologeticCategories = sqliteTable("apologetic_categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name", { length: 100 }).notNull().unique(),
  description: text("description"),
  orderIndex: integer("order_index").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export type ApologeticCategory = typeof apologeticCategories.$inferSelect;
export type InsertApologeticCategory = typeof apologeticCategories.$inferInsert;

/**
 * Apologetic Subcategories table
 * Subcategories within each main category (60+ subcategories)
 */
export const apologeticSubcategories = sqliteTable(
  "apologetic_subcategories",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    categoryId: integer("category_id").notNull(),
    name: text("name", { length: 150 }).notNull(),
    description: text("description"),
    orderIndex: integer("order_index").notNull(),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
  },
  (table) => ({
    categoryIdx: index("category_idx").on(table.categoryId),
  })
);

export type ApologeticSubcategory = typeof apologeticSubcategories.$inferSelect;
export type InsertApologeticSubcategory = typeof apologeticSubcategories.$inferInsert;

/**
 * Apologetic Commentaries table
 * Contains problem + apologetic response for specific biblical passages
 */
export const apologeticCommentaries = sqliteTable(
  "apologetic_commentaries",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    subcategoryId: integer("subcategory_id").notNull(),
    bookCode: text("book_code", { length: 10 }).notNull(), // "Gen", "Mat", etc.
    chapter: integer("chapter").notNull(),
    verseStart: integer("verse_start").notNull(),
    verseEnd: integer("verse_end"), // NULL if single verse
    problem: text("problem").notNull(), // The apologetic problem/question
    response: text("response").notNull(), // The apologetic answer
    tags: text("tags"), // Comma-separated tags
    createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
  },
  (table) => ({
    subcategoryIdx: index("subcategory_idx").on(table.subcategoryId),
    referenceIdx: index("reference_idx").on(table.bookCode, table.chapter, table.verseStart),
  })
);

export type ApologeticCommentary = typeof apologeticCommentaries.$inferSelect;
export type InsertApologeticCommentary = typeof apologeticCommentaries.$inferInsert;
