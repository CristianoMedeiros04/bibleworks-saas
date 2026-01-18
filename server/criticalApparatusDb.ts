import { getDb } from "./db";
import { criticalApparatus } from "../drizzle/schema";
import { eq, and } from "drizzle-orm";

/**
 * Get critical apparatus entries for a specific verse
 */
export async function getCriticalApparatusEntries(
  apparatusType: string,
  book: string,
  chapter: number,
  verse: number
) {
  const db = await getDb();
  
  const entries = await db
    .select()
    .from(criticalApparatus)
    .where(
      and(
        eq(criticalApparatus.apparatusType, apparatusType),
        eq(criticalApparatus.book, book),
        eq(criticalApparatus.chapter, chapter),
        eq(criticalApparatus.verse, verse)
      )
    );
  
  return entries;
}

/**
 * Get all available apparatus types
 */
export async function getAvailableApparatusTypes() {
  const db = await getDb();
  
  const types = await db
    .selectDistinct({ apparatusType: criticalApparatus.apparatusType })
    .from(criticalApparatus);
  
  return types.map(t => t.apparatusType);
}
