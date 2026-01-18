import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as bibleDb from "./bibleDb";
import * as booksDb from "./booksDb";
import { getLexiconEntriesByWord } from "./bibleDb_lexicon_word";
import * as commentariesDb from "./bibleDb_commentaries";
import * as contextDb from "./bibleDb_context";
import * as frequencyDb from "./bibleDb_frequency";
import * as criticalApparatusDb from "./criticalApparatusDb";
import * as apologeticDb from "./apologeticDb";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // BibleWorks API Routes
  bible: router({
    // Obter todas as versões bíblicas disponíveis
    getVersions: publicProcedure.query(() => {
      return bibleDb.getAllVersions();
    }),

    // Obter todos os livros da Bíblia
    getBooks: publicProcedure.query(() => {
      return bibleDb.getAllBooks();
    }),

    // Obter verse_id por referência (book/chapter/verse)
    getVerseByReference: publicProcedure
      .input(z.object({
        bookCode: z.string(),
        chapter: z.number(),
        verse: z.number(),
        versionCode: z.string().optional(),
      }))
      .query(({ input }) => {
        const verseId = bibleDb.getVerseIdByBookChapterVerse(
          input.bookCode,
          input.chapter,
          input.verse
        );
        if (!verseId) {
          return null;
        }
        return { verse_id: verseId };
      }),

    // Obter capítulos de um livro (por bookCode)
    getChapters: publicProcedure
      .input(z.object({ bookCode: z.string() }))
      .query(({ input }) => {
        return bibleDb.getChaptersByBookCode(input.bookCode);
      }),

    // Obter versículos de um capítulo (por bookCode e chapterNumber)
    getVerses: publicProcedure
      .input(z.object({ bookCode: z.string(), chapterNumber: z.number() }))
      .query(({ input }) => {
        return bibleDb.getVersesByBookCodeAndChapter(input.bookCode, input.chapterNumber);
      }),

    // Obter todos os versículos de um livro inteiro (para modo rolagem vertical)
    getBookText: publicProcedure
      .input(z.object({
        versionCode: z.string(),
        bookCode: z.string(),
      }))
      .query(({ input }) => {
        const version = bibleDb.getVersionByCode(input.versionCode);
        if (!version) {
          return { verses: [], error: 'Versão não encontrada' };
        }
        const verses = bibleDb.getBookTexts(
          version.version_id,
          input.bookCode
        );
        return { verses, version };
      }),

    // Obter texto de um versículo específico
    getVerseText: publicProcedure
      .input(z.object({
        book: z.string(),
        chapter: z.number(),
        verse: z.number(),
        version: z.string().default("ARA"),
      }))
      .query(({ input }) => {
        const version = bibleDb.getVersionByCode(input.version);
        if (!version) {
          return null;
        }
        
        // Converter nome do livro português para código
        const bookMap: Record<string, string> = {
          "Gênesis": "Gen", "Êxodo": "Exod", "Levítico": "Lev", "Números": "Num",
          "Deuteronômio": "Deut", "Josué": "Josh", "Juízes": "Judg", "Rute": "Ruth",
          "1 Samuel": "1Sam", "2 Samuel": "2Sam", "1 Reis": "1Kgs", "2 Reis": "2Kgs",
          "1 Crônicas": "1Chr", "2 Crônicas": "2Chr", "Esdras": "Ezra", "Neemias": "Neh",
          "Ester": "Esth", "Jó": "Job", "Salmos": "Ps", "Provérbios": "Prov",
          "Eclesiastes": "Eccl", "Cantares": "Song", "Isaías": "Isa", "Jeremias": "Jer",
          "Lamentações": "Lam", "Ezequiel": "Ezek", "Daniel": "Dan", "Oséias": "Hos",
          "Joel": "Joel", "Amós": "Amos", "Obadias": "Obad", "Jonas": "Jonah",
          "Miquéias": "Mic", "Naum": "Nah", "Habacuque": "Hab", "Sofonias": "Zeph",
          "Ageu": "Hag", "Zacarias": "Zech", "Malaquias": "Mal",
          "Mateus": "Matt", "Marcos": "Mark", "Lucas": "Luke", "João": "John",
          "Atos": "Acts", "Romanos": "Rom", "1 Coríntios": "1Cor", "2 Coríntios": "2Cor",
          "Gálatas": "Gal", "Efésios": "Eph", "Filipenses": "Phil", "Colossenses": "Col",
          "1 Tessalonicenses": "1Thess", "2 Tessalonicenses": "2Thess",
          "1 Timóteo": "1Tim", "2 Timóteo": "2Tim", "Tito": "Titus", "Filemom": "Phlm",
          "Hebreus": "Heb", "Tiago": "Jas", "1 Pedro": "1Pet", "2 Pedro": "2Pet",
          "1 João": "1John", "2 João": "2John", "3 João": "3John", "Judas": "Jude",
          "Apocalipse": "Rev",
        };
        
        const bookCode = bookMap[input.book] || input.book;
        const verseId = bibleDb.getVerseIdByBookChapterVerse(bookCode, input.chapter, input.verse);
        if (!verseId) {
          return null;
        }
        
        const verseData = bibleDb.getVerseText(version.version_id, verseId);
        return verseData?.verse_text || null;
      }),

    // Obter texto de um capítulo em uma versão específica
    getChapterText: publicProcedure
      .input(z.object({
        versionCode: z.string(),
        bookCode: z.string(),
        chapterNumber: z.number(),
      }))
      .query(({ input }) => {
        const version = bibleDb.getVersionByCode(input.versionCode);
        if (!version) {
          return { verses: [], error: 'Versão não encontrada' };
        }
        const verses = bibleDb.getChapterTexts(
          version.version_id,
          input.bookCode,
          input.chapterNumber
        );
        return { verses, version };
      }),

    // Obter texto de um capítulo em múltiplas versões (modo comparativo)
    getChapterTextMultiple: publicProcedure
      .input(z.object({
        versionCodes: z.array(z.string()),
        bookCode: z.string(),
        chapterNumber: z.number(),
      }))
      .query(({ input }) => {
        const versions = input.versionCodes
          .map(code => bibleDb.getVersionByCode(code))
          .filter((v): v is bibleDb.TextVersion => v !== null);
        
        if (versions.length === 0) {
          return { verses: [], versions: [], error: 'Nenhuma versão encontrada' };
        }

        const versionIds = versions.map(v => v.version_id);
        const verses = bibleDb.getChapterTextsMultipleVersions(
          versionIds,
          input.bookCode,
          input.chapterNumber
        );

        // Agrupar por versículo
        const groupedByVerse: Record<number, Array<{
          verse_id: number;
          version_code: string;
          verse_text: string;
        }>> = {};

        verses.forEach(v => {
          if (!groupedByVerse[v.verse_number]) {
            groupedByVerse[v.verse_number] = [];
          }
          groupedByVerse[v.verse_number].push({
            verse_id: v.verse_id,
            version_code: v.version_code,
            verse_text: v.verse_text,
          });
        });

        return { 
          groupedVerses: groupedByVerse, 
          versions,
          bookCode: input.bookCode,
          chapterNumber: input.chapterNumber,
        };
      }),

    // Obter informações de um livro
    getBook: publicProcedure
      .input(z.object({ bookCode: z.string() }))
      .query(({ input }) => {
        return bibleDb.getBookByCode(input.bookCode);
      }),

    // Buscar versículos por texto
    searchVerses: publicProcedure
      .input(z.object({
        versionCode: z.string(),
        searchText: z.string(),
        limit: z.number().optional().default(100),
      }))
      .query(({ input }) => {
        const version = bibleDb.getVersionByCode(input.versionCode);
        if (!version) {
          return { results: [], error: 'Versão não encontrada' };
        }
        const results = bibleDb.searchVerses(
          version.version_id,
          input.searchText,
          input.limit
        );
        return { results, version };
      }),

    // Buscar versículos em múltiplas versões
    searchVersesMultiple: publicProcedure
      .input(z.object({
        versionCodes: z.array(z.string()),
        searchText: z.string(),
        searchType: z.string().optional().default('and'),
        bookCodes: z.array(z.string()).optional(),
        limit: z.number().optional().default(500),
      }))
      .mutation(({ input }) => {
        const versions = input.versionCodes
          .map(code => bibleDb.getVersionByCode(code))
          .filter((v): v is bibleDb.TextVersion => v !== null);
        
        if (versions.length === 0) {
          return { results: [], error: 'Nenhuma versão encontrada' };
        }

        const versionIds = versions.map(v => v.version_id);
        const results = bibleDb.searchVersesMultiple(
          versionIds,
          input.searchText,
          input.searchType,
          input.bookCodes,
          input.limit
        );
        return { results, versions };
      }),

    // Obter chapter_id a partir de book_code e chapter_number
    getChapterId: publicProcedure
      .input(z.object({
        bookCode: z.string(),
        chapterNumber: z.number(),
      }))
      .query(({ input }) => {
        return bibleDb.getChapterId(input.bookCode, input.chapterNumber);
      }),

    // Obter verse_id a partir da referência do versículo
    getVerseId: publicProcedure
      .input(z.object({ verseReference: z.string() }))
      .query(({ input }) => {
        return bibleDb.getVerseIdByReference(input.verseReference);
      }),
  }),

  // ==========================================
  // ROTAS DE ANOTAÇÕES
  // ==========================================
  annotations: router({
    // Criar nova anotação
    create: protectedProcedure
      .input(z.object({
        bookCode: z.string(),
        startChapter: z.number(),
        startVerse: z.number(),
        endChapter: z.number(),
        endVerse: z.number(),
        selectedText: z.string(),
        annotationText: z.string(),
        annotationType: z.string().optional().default('note'),
        formattingJson: z.string().optional(),
      }))
      .mutation(({ ctx, input }) => {
        // Obter verseId do versículo inicial
        const verseId = bibleDb.getVerseIdByBookChapterVerse(
          input.bookCode,
          input.startChapter,
          input.startVerse
        );
        if (!verseId) {
          throw new Error('Versículo não encontrado');
        }
        const annotation = bibleDb.createAnnotation(
          ctx.user.id,
          verseId,
          0, // charStart - usar 0 para seleção de versículo inteiro
          input.selectedText.length, // charEnd
          input.annotationText,
          input.annotationType,
          JSON.stringify({
            selectedText: input.selectedText,
            startChapter: input.startChapter,
            startVerse: input.startVerse,
            endChapter: input.endChapter,
            endVerse: input.endVerse,
          })
        );
        return annotation;
      }),

    // Obter anotações de um versículo
    getByVerse: protectedProcedure
      .input(z.object({ verseId: z.number() }))
      .query(({ ctx, input }) => {
        return bibleDb.getAnnotationsByVerse(ctx.user.id, input.verseId);
      }),

    // Obter todas as anotações do usuário
    getAll: protectedProcedure
      .input(z.object({ limit: z.number().optional().default(100) }))
      .query(({ ctx, input }) => {
        return bibleDb.getAnnotationsWithVerseInfo(ctx.user.id, input.limit);
      }),

    // Atualizar anotação
    update: protectedProcedure
      .input(z.object({
        annotationId: z.number(),
        formattingJson: z.string(),
        annotationType: z.string().optional(),
      }))
      .mutation(({ ctx, input }) => {
        const success = bibleDb.updateAnnotation(
          input.annotationId,
          ctx.user.id,
          input.formattingJson,
          input.annotationType
        );
        return { success };
      }),

    // Deletar anotação
    delete: protectedProcedure
      .input(z.object({ annotationId: z.number() }))
      .mutation(({ ctx, input }) => {
        const success = bibleDb.deleteAnnotation(input.annotationId, ctx.user.id);
        return { success };
      }),
  }),

  // ==========================================
  // ROTAS DE DESTAQUES
  // ==========================================
  highlights: router({
    // Criar novo destaque
    create: protectedProcedure
      .input(z.object({
        bookCode: z.string(),
        startChapter: z.number(),
        startVerse: z.number(),
        endChapter: z.number(),
        endVerse: z.number(),
        highlightedText: z.string(),
        color: z.string().optional().default('#FFFF00'),
      }))
      .mutation(({ ctx, input }) => {
        // Obter verseId do versículo inicial
        const verseId = bibleDb.getVerseIdByBookChapterVerse(
          input.bookCode,
          input.startChapter,
          input.startVerse
        );
        if (!verseId) {
          throw new Error('Versículo não encontrado');
        }
        const highlight = bibleDb.createHighlight(
          ctx.user.id,
          verseId,
          0, // charStart
          input.highlightedText.length, // charEnd
          JSON.stringify({
            text: input.highlightedText,
            color: input.color,
            startChapter: input.startChapter,
            startVerse: input.startVerse,
            endChapter: input.endChapter,
            endVerse: input.endVerse,
          }),
          null // colorId - usar null pois vamos armazenar a cor no JSON
        );
        return highlight;
      }),

    // Obter destaques de um versículo
    getByVerse: protectedProcedure
      .input(z.object({ verseId: z.number() }))
      .query(({ ctx, input }) => {
        return bibleDb.getHighlightsByVerse(ctx.user.id, input.verseId);
      }),

    // Obter todos os destaques do usuário
    getAll: protectedProcedure
      .input(z.object({ limit: z.number().optional().default(500) }))
      .query(({ ctx, input }) => {
        return bibleDb.getHighlightsWithVerseInfo(ctx.user.id, input.limit);
      }),

    // Atualizar destaque (cor)
    update: protectedProcedure
      .input(z.object({
        highlightId: z.number(),
        colorId: z.number().nullable(),
      }))
      .mutation(({ ctx, input }) => {
        const success = bibleDb.updateHighlight(
          input.highlightId,
          ctx.user.id,
          input.colorId
        );
        return { success };
      }),

    // Deletar destaque
    delete: protectedProcedure
      .input(z.object({ highlightId: z.number() }))
      .mutation(({ ctx, input }) => {
        const success = bibleDb.deleteHighlight(input.highlightId, ctx.user.id);
        return { success };
      }),

    // Obter destaques e anotações de múltiplos versículos (para carregar capítulo)
    getByVerseIds: protectedProcedure
      .input(z.object({ verseIds: z.array(z.number()) }))
      .query(({ ctx, input }) => {
        return bibleDb.getHighlightsAndAnnotationsByVerseIds(ctx.user.id, input.verseIds);
      }),
  }),

  // ==========================================
  // ROTAS DE MORFOLOGIA
  // ==========================================
  morphology: router({
    // Obter análise morfológica de uma palavra
    getWordAnalysis: publicProcedure
      .input(z.object({
        word: z.string(),
        verseId: z.number(),
        position: z.number(),
        language: z.enum(['grc', 'heb']),
      }))
      .query(({ input }) => {
        return bibleDb.getWordMorphology(
          input.verseId,
          input.position,
          input.language
        );
      }),
  }),

  // ==========================================
  // ROTAS DE LÉXICOS E DICIONÁRIOS
  // ==========================================
  lexicon: router({
    // Listar todos os léxicos disponíveis
    getAll: publicProcedure.query(() => {
      return bibleDb.getAllLexicons();
    }),

    // Get lexicon entries for a specific word (by verse_id + word_position)
    getByWord: publicProcedure
      .input(z.object({
        verseId: z.number(),
        wordPosition: z.number(),
      }))
      .query(({ input }) => {
        return getLexiconEntriesByWord(input.verseId, input.wordPosition);
      }),

    // Buscar entrada por número Strong's (G1234 ou H5678)
    getByStrongs: publicProcedure
      .input(z.object({ strongsNumber: z.string() }))
      .query(({ input }) => {
        return bibleDb.getLexiconEntryByStrongs(input.strongsNumber);
      }),

    // Buscar entrada por chave
    getByKey: publicProcedure
      .input(z.object({
        lexiconCode: z.string(),
        entryKey: z.string(),
      }))
      .query(({ input }) => {
        return bibleDb.getLexiconEntryByKey(input.lexiconCode, input.entryKey);
      }),

    // Pesquisar entradas
    search: publicProcedure
      .input(z.object({
        searchTerm: z.string(),
        lexiconCode: z.string().optional(),
        limit: z.number().optional().default(50),
      }))
      .query(({ input }) => {
        return bibleDb.searchLexiconEntries(
          input.searchTerm,
          input.lexiconCode,
          input.limit
        );
      }),

    // Buscar léxicos e dicionários por versículo
    getByVerse: publicProcedure
      .input(z.object({
        verseId: z.number(),
      }))
      .query(({ input }) => {
        const { getLexiconEntriesByVerse } = require('./bibleDb_lexicon_verse');
        return getLexiconEntriesByVerse(input.verseId);
      }),

    // Obter metadados de um léxico
    getMetadata: publicProcedure
      .input(z.object({ lexiconCode: z.string() }))
      .query(({ input }) => {
        return bibleDb.getLexiconMetadata(input.lexiconCode);
      }),
  }),

  // ==========================================
  // ROTAS DE COMENTÁRIOS
  // ==========================================
  commentaries: router({
    // Listar todos os comentários disponíveis
    getAll: publicProcedure.query(() => {
      return commentariesDb.getAllCommentaries();
    }),

    // Buscar comentários para um versículo
    getByVerse: publicProcedure
      .input(z.object({ verseId: z.number() }))
      .query(({ input }) => {
        return commentariesDb.getCommentariesByVerse(input.verseId);
      }),

    // Buscar comentários por referência bíblica
    getByReference: publicProcedure
      .input(z.object({
        bookCode: z.string(),
        chapter: z.number(),
        verse: z.number(),
      }))
      .query(({ input }) => {
        return commentariesDb.getCommentariesByReference(
          input.bookCode,
          input.chapter,
          input.verse
        );
      }),

    // Buscar comentário específico de um comentarista para um versículo
    getByVerseAndCode: publicProcedure
      .input(z.object({
        verseId: z.number(),
        commentaryCode: z.string(),
      }))
      .query(({ input }) => {
        return commentariesDb.getCommentaryByVerseAndCode(
          input.verseId,
          input.commentaryCode
        );
      }),
  }),

  // ==========================================
  // ROTAS DE CONTEXTO
  // ==========================================
  context: router({
    // Analisar perícope (baseado no outline)
    analyzePericopeContext: publicProcedure
      .input(z.object({
        versionCode: z.string(),
        bookCode: z.string(),
        chapter: z.number(),
        verse: z.number(),
      }))
      .query(({ input }) => {
        return contextDb.analyzePericopeContext(
          input.versionCode,
          input.bookCode,
          input.chapter,
          input.verse
        );
      }),

    // Analisar livro inteiro
    analyzeBookContext: publicProcedure
      .input(z.object({
        versionCode: z.string(),
        bookCode: z.string(),
      }))
      .query(({ input }) => {
        return contextDb.analyzeBookContext(
          input.versionCode,
          input.bookCode
        );
      }),

    // Analisar capítulo
    analyzeChapterContext: publicProcedure
      .input(z.object({
        versionCode: z.string(),
        bookCode: z.string(),
        chapter: z.number(),
      }))
      .query(({ input }) => {
        return contextDb.analyzeChapterContext(
          input.versionCode,
          input.bookCode,
          input.chapter
        );
      }),
  }),

  // ==========================================
  // ROTAS DE FREQUÊNCIA
  // ==========================================
  frequency: router({
    searchWord: publicProcedure
      .input(z.object({
        word: z.string(),
        versionCode: z.string(),
        scope: z.enum(["version", "testament", "book", "chapter", "verse", "pericope"]),
        bookCode: z.string().optional(),
        chapter: z.number().optional(),
        verse: z.number().optional(),
      }))
      .query(({ input }) => {
        return frequencyDb.searchWordFrequency(
          input.word,
          input.versionCode,
          input.scope,
          input.bookCode,
          input.chapter,
          input.verse
        );
      }),
  }),

  // ==========================================
  // ROTAS DE REFERÊNCIAS CRUZADAS
  // ==========================================
  crossReferences: router({
    // Buscar referências cruzadas para um versículo específico
    getForVerse: publicProcedure
      .input(z.object({
        book: z.string(),
        chapter: z.number(),
        verse: z.number(),
      }))
      .query(async ({ input }) => {
        const { getCrossReferencesForVerse } = await import('./crossReferencesDb');
        return getCrossReferencesForVerse(input.book, input.chapter, input.verse);
      }),

    // Buscar referências bidirecionais (tanto FROM quanto TO)
    getBidirectional: publicProcedure
      .input(z.object({
        book: z.string(),
        chapter: z.number(),
        verse: z.number(),
      }))
      .query(async ({ input }) => {
        const { getCrossReferencesBidirectional } = await import('./crossReferencesDb');
        return getCrossReferencesBidirectional(input.book, input.chapter, input.verse);
      }),

    // Buscar referências para um range de versículos
    getForRange: publicProcedure
      .input(z.object({
        book: z.string(),
        chapter: z.number(),
        verseStart: z.number(),
        verseEnd: z.number(),
      }))
      .query(async ({ input }) => {
        const { getCrossReferencesForRange } = await import('./crossReferencesDb');
        return getCrossReferencesForRange(
          input.book,
          input.chapter,
          input.verseStart,
          input.verseEnd
        );
      }),

    // Obter estatísticas de referências
    getStats: publicProcedure.query(async () => {
      const { getTotalCrossReferencesCount, getCrossReferencesStatsByBook } = await import('./crossReferencesDb');
      const [total, statsByBook] = await Promise.all([
        getTotalCrossReferencesCount(),
        getCrossReferencesStatsByBook(),
      ]);
      return { total, statsByBook };
    }),
  }),

  // ==========================================
  // ROTAS DE APARATO CRÍTICO
  // ==========================================
  criticalApparatus: router({
    // Obter tipos de aparatos disponíveis
    getAvailableTypes: publicProcedure.query(() => {
      return criticalApparatusDb.getAvailableApparatusTypes();
    }),

    // Obter entradas de aparato crítico para um versículo
    getEntries: publicProcedure
      .input(z.object({
        apparatusType: z.string(),
        book: z.string(),
        chapter: z.number(),
        verse: z.number(),
      }))
      .query(({ input }) => {
        return criticalApparatusDb.getCriticalApparatusEntries(
          input.apparatusType,
          input.book,
          input.chapter,
          input.verse
        );
      }),
  }),

  // ==========================================
  // ROTAS DE APOLOGÉTICA
  // ==========================================
  apologetics: router({
    // Obter todas as categorias apologéticas
    getCategories: publicProcedure.query(() => {
      return apologeticDb.getAllCategories();
    }),

    // Obter passagens por categorias selecionadas
    getPassagesByCategories: publicProcedure
      .input(z.object({ categoryIds: z.array(z.number()) }))
      .query(({ input }) => {
        return apologeticDb.getPassagesByCategories(input.categoryIds);
      }),

    // Obter passagens com filtros (categorias + pesquisa)
    getPassages: publicProcedure
      .input(z.object({
        categoryIds: z.array(z.number()).optional(),
        searchQuery: z.string().optional(),
      }).optional())
      .query(({ input }) => {
        return apologeticDb.getPassagesFiltered(input?.categoryIds, input?.searchQuery);
      }),

    // Obter passagem por ID
    getPassageById: publicProcedure
      .input(z.object({ passageId: z.number() }))
      .query(({ input }) => {
        return apologeticDb.getPassageById(input.passageId);
      }),

    // Obter comentário completo por ID da passagem
    getCommentaryByPassage: publicProcedure
      .input(z.object({ passageId: z.number() }))
      .query(({ input }) => {
        return apologeticDb.getCommentaryById(input.passageId);
      }),

    // Obter comentário por referência bíblica
    getCommentary: publicProcedure
      .input(z.object({
        bookCode: z.string(),
        chapterNumber: z.number(),
        verseNumber: z.number(),
      }))
      .query(({ input }) => {
        return apologeticDb.getCommentaryByReference(
          input.bookCode,
          input.chapterNumber,
          input.verseNumber
        );
      }),

    // Criar novo comentário (protegido)
    createCommentary: protectedProcedure
      .input(z.object({
        category_id: z.number(),
        book_code: z.string(),
        chapter: z.number(),
        verse_start: z.number(),
        verse_end: z.number().nullable(),
        title: z.string(),
        problem: z.string(),
        apologetic_response: z.string(),
        bible_references: z.string().nullable(),
      }))
      .mutation(({ input }) => {
        const id = apologeticDb.createCommentary(input);
        return { id, success: true };
      }),

    // Atualizar comentário (protegido)
    updateCommentary: protectedProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        problem: z.string().optional(),
        apologetic_response: z.string().optional(),
        bible_references: z.string().nullable().optional(),
      }))
      .mutation(({ input }) => {
        const { id, ...data } = input;
        const success = apologeticDb.updateCommentary(id, data);
        return { success };
      }),

    // Deletar comentário (protegido)
    deleteCommentary: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => {
        const success = apologeticDb.deleteCommentary(input.id);
        return { success };
      }),

    // Obter comentários que abrangem um trecho de versículos
    getCommentariesForRange: publicProcedure
      .input(z.object({
        bookCode: z.string(),
        chapterNumber: z.number(),
        verseStart: z.number(),
        verseEnd: z.number(),
      }))
      .query(({ input }) => {
        return apologeticDb.getCommentariesForVerseRange(
          input.bookCode,
          input.chapterNumber,
          input.verseStart,
          input.verseEnd
        );
      }),
  }),

  // ==========================================
  // ROTAS DE INFORMAÇÕES DOS LIVROS
  // ==========================================
  books: router({
    // Obter informações detalhadas de um livro
    getInfo: publicProcedure
      .input(z.object({ bookCode: z.string() }))
      .query(({ input }) => {
        return booksDb.getBookInfo(input.bookCode);
      }),

    // Obter outline estrutural de um livro
    getOutline: publicProcedure
      .input(z.object({ bookCode: z.string() }))
      .query(({ input }) => {
        return booksDb.getBookOutline(input.bookCode);
      }),
  }),
});

export type AppRouter = typeof appRouter;
