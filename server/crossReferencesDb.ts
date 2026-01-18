import { getDb } from "./db";
import { crossReferences } from "../drizzle/schema";
import { eq, and, or, sql } from "drizzle-orm";

/**
 * Busca referências cruzadas para um versículo específico
 * @param book Nome do livro (ex: "Genesis", "Matthew")
 * @param chapter Número do capítulo
 * @param verse Número do versículo
 * @returns Array de referências cruzadas ordenadas por relevância (votes)
 */
export async function getCrossReferencesForVerse(
  book: string,
  chapter: number,
  verse: number
) {
  const db = await getDb();
  if (!db) return [];
  
  const refs = await db
    .select()
    .from(crossReferences)
    .where(
      and(
        eq(crossReferences.fromBook, book),
        eq(crossReferences.fromChapter, chapter),
        eq(crossReferences.fromVerse, verse)
      )
    )
    .orderBy(sql`${crossReferences.votes} DESC`)
    .limit(100); // Limitar a 100 referências mais relevantes

  return refs;
}

/**
 * Busca referências cruzadas bidirecionais (tanto FROM quanto TO)
 * @param book Nome do livro
 * @param chapter Número do capítulo
 * @param verse Número do versículo
 * @returns Array de referências cruzadas (ambas direções)
 */
export async function getCrossReferencesBidirectional(
  book: string,
  chapter: number,
  verse: number
) {
  const db = await getDb();
  if (!db) return { outgoing: [], incoming: [] };
  
  // Buscar referências onde o versículo é origem (FROM)
  const fromRefs = await db
    .select()
    .from(crossReferences)
    .where(
      and(
        eq(crossReferences.fromBook, book),
        eq(crossReferences.fromChapter, chapter),
        eq(crossReferences.fromVerse, verse)
      )
    )
    .orderBy(sql`${crossReferences.votes} DESC`);

  // Buscar referências onde o versículo é destino (TO)
  const toRefs = await db
    .select()
    .from(crossReferences)
    .where(
      and(
        eq(crossReferences.toBook, book),
        eq(crossReferences.toChapter, chapter),
        or(
          eq(crossReferences.toVerseStart, verse),
          and(
            sql`${crossReferences.toVerseStart} <= ${verse}`,
            sql`${crossReferences.toVerseEnd} >= ${verse}`
          )
        )
      )
    )
    .orderBy(sql`${crossReferences.votes} DESC`);

  return {
    outgoing: fromRefs, // Referências que saem deste versículo
    incoming: toRefs,   // Referências que apontam para este versículo
  };
}

/**
 * Busca referências cruzadas para um range de versículos
 * @param book Nome do livro
 * @param chapter Número do capítulo
 * @param verseStart Versículo inicial
 * @param verseEnd Versículo final
 * @returns Array de referências cruzadas
 */
export async function getCrossReferencesForRange(
  book: string,
  chapter: number,
  verseStart: number,
  verseEnd: number
) {
  const db = await getDb();
  if (!db) return [];
  
  const refs = await db
    .select()
    .from(crossReferences)
    .where(
      and(
        eq(crossReferences.fromBook, book),
        eq(crossReferences.fromChapter, chapter),
        sql`${crossReferences.fromVerse} >= ${verseStart}`,
        sql`${crossReferences.fromVerse} <= ${verseEnd}`
      )
    )
    .orderBy(sql`${crossReferences.votes} DESC`)
    .limit(200);

  return refs;
}

/**
 * Conta o total de referências cruzadas no banco
 * @returns Número total de referências
 */
export async function getTotalCrossReferencesCount() {
  const db = await getDb();
  if (!db) return 0;
  
  const result = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(crossReferences);
  
  return result[0]?.count || 0;
}

/**
 * Busca estatísticas de referências por livro
 * @returns Array com contagem de referências por livro
 */
export async function getCrossReferencesStatsByBook() {
  const db = await getDb();
  if (!db) return [];
  
  const stats = await db
    .select({
      book: crossReferences.fromBook,
      count: sql<number>`COUNT(*)`,
      avgVotes: sql<number>`AVG(${crossReferences.votes})`,
    })
    .from(crossReferences)
    .groupBy(crossReferences.fromBook)
    .orderBy(sql`COUNT(*) DESC`);

  return stats;
}
