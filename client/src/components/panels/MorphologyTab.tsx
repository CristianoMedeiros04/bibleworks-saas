import { useUIStore } from "@/stores/uiStore";
import { trpc } from "@/lib/trpc";
import { Loader2, BookOpen, Languages, Book } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function MorphologyTab() {
  const { selectedWord } = useUIStore();

  // Query para buscar dados morfológicos
  const { data: morphData, isLoading: isMorphLoading } = trpc.morphology.getWordAnalysis.useQuery(
    {
      word: selectedWord?.word || "",
      verseId: selectedWord?.verseId || 0,
      position: selectedWord?.position || 0,
      language: selectedWord?.language || "grc",
    },
    {
      enabled: !!selectedWord,
    }
  );

  // Query para buscar léxicos e dicionários
  const { data: lexiconData, isLoading: isLexiconLoading } = trpc.lexicon.getByWord.useQuery(
    {
      verseId: selectedWord?.verseId || 0,
      wordPosition: selectedWord?.position || 0,
    },
    {
      enabled: !!selectedWord,
    }
  );

  if (!selectedWord) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <Languages className="h-16 w-16 text-muted-foreground/30 mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Análise Completa
        </h3>
        <p className="text-sm text-muted-foreground max-w-md">
          Clique em uma palavra grega ou hebraica no Browse Window para ver sua
          análise gramatical completa, definições de léxicos e referências em dicionários.
        </p>
      </div>
    );
  }

  const isLoading = isMorphLoading || isLexiconLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const isHebrew = selectedWord.language === "heb";

  return (
    <div className="space-y-4">
      {/* Palavra selecionada */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Languages className="h-5 w-5 text-primary" />
            Palavra Selecionada
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-baseline gap-3">
              <span
                className={`text-3xl font-semibold ${
                  isHebrew ? "font-hebrew" : "font-greek"
                }`}
                dir={isHebrew ? "rtl" : "ltr"}
              >
                {selectedWord.word}
              </span>
              <Badge variant="outline" className="text-xs">
                {isHebrew ? "Hebraico" : "Grego"}
              </Badge>
            </div>
            {morphData?.transliteration && (
              <div className="text-sm text-muted-foreground mt-1">
                <span className="font-medium">Transliteração:</span>{" "}
                <span className="font-mono text-base">
                  {morphData.transliteration}
                </span>
              </div>
            )}
            {morphData?.lemma && (
              <div className="text-sm text-muted-foreground">
                <span className="font-medium">Lema:</span>{" "}
                <span
                  className={isHebrew ? "font-hebrew" : "font-greek"}
                  dir={isHebrew ? "rtl" : "ltr"}
                >
                  {morphData.lemma}
                </span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Análise Gramatical */}
      {morphData && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Análise Gramatical</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {morphData.part_of_speech && (
                <MorphField
                  label="Classe Gramatical"
                  value={formatPartOfSpeech(morphData.part_of_speech)}
                />
              )}
              {('case_value' in morphData) && morphData.case_value && (
                <MorphField label="Caso" value={formatCase(morphData.case_value)} />
              )}
              {morphData.gender && (
                <MorphField label="Gênero" value={formatGender(morphData.gender)} />
              )}
              {morphData.number_value && (
                <MorphField label="Número" value={formatNumber(morphData.number_value)} />
              )}
              {morphData.person && (
                <MorphField label="Pessoa" value={morphData.person} />
              )}
              {morphData.tense && (
                <MorphField label="Tempo" value={formatTense(morphData.tense)} />
              )}
              {morphData.voice && (
                <MorphField label="Voz" value={formatVoice(morphData.voice)} />
              )}
              {morphData.mood && (
                <MorphField label="Modo" value={formatMood(morphData.mood)} />
              )}
              {('stem' in morphData) && morphData.stem && (
                <MorphField label="Binyan" value={formatStem(morphData.stem)} />
              )}
            </div>

            {/* Código Morfológico */}
            {morphData.morphology_code && (
              <div className="mt-4 pt-4 border-t">
                <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Código Morfológico
                </div>
                <code className="text-sm bg-muted px-3 py-2 rounded-md block font-mono">
                  {morphData.morphology_code}
                </code>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Léxicos (Strong's Dictionary) - Fundo Azul */}
      {lexiconData && lexiconData.lexicons && lexiconData.lexicons.length > 0 && (
        <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2 text-blue-900 dark:text-blue-100">
              <BookOpen className="h-5 w-5" />
              Léxicos
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {lexiconData.lexicons.map((entry, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-blue-900 dark:text-blue-100">
                    {entry.source}
                  </span>
                  {entry.strongs_number && (
                    <Badge variant="secondary" className="text-xs">
                      {entry.entry_key}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  {entry.definition}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Dicionários Bíblicos - Fundo Verde */}
      {lexiconData && lexiconData.dictionaries && lexiconData.dictionaries.length > 0 && (
        <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2 text-green-900 dark:text-green-100">
              <Book className="h-5 w-5" />
              Dicionários Bíblicos
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {lexiconData.dictionaries.map((entry, index) => (
              <div key={index} className="space-y-2">
                <span className="text-sm font-semibold text-green-900 dark:text-green-100">
                  {entry.source}
                </span>
                <p className="text-sm text-foreground leading-relaxed">
                  {entry.definition}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Mensagem quando não há dados de léxicos */}
      {lexiconData && 
       lexiconData.lexicons.length === 0 && 
       lexiconData.dictionaries.length === 0 && (
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground text-center">
              Nenhuma definição de léxico ou dicionário disponível para esta palavra.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// Componente auxiliar para exibir campos morfológicos
function MorphField({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
        {label}
      </div>
      <div className="text-sm font-semibold text-foreground">{value}</div>
    </div>
  );
}

// Funções de formatação
function formatPartOfSpeech(pos: string): string {
  const map: Record<string, string> = {
    noun: "Substantivo",
    verb: "Verbo",
    adjective: "Adjetivo",
    pronoun: "Pronome",
    article: "Artigo",
    conjunction: "Conjunção",
    adverb: "Advérbio",
    preposition: "Preposição",
    particle: "Partícula",
    interjection: "Interjeição",
    number: "Numeral",
  };
  return map[pos] || pos;
}

function formatCase(caseValue: string): string {
  const map: Record<string, string> = {
    nominative: "Nominativo",
    genitive: "Genitivo",
    dative: "Dativo",
    accusative: "Acusativo",
    vocative: "Vocativo",
  };
  return map[caseValue] || caseValue;
}

function formatGender(gender: string): string {
  const map: Record<string, string> = {
    masculine: "Masculino",
    feminine: "Feminino",
    neuter: "Neutro",
    common: "Comum",
    both: "Ambos",
  };
  return map[gender] || gender;
}

function formatNumber(number: string): string {
  const map: Record<string, string> = {
    singular: "Singular",
    plural: "Plural",
    dual: "Dual",
  };
  return map[number] || number;
}

function formatTense(tense: string): string {
  const map: Record<string, string> = {
    present: "Presente",
    imperfect: "Imperfeito",
    future: "Futuro",
    aorist: "Aoristo",
    perfect: "Perfeito",
    pluperfect: "Mais-que-perfeito",
    "waw consecutive": "Waw Consecutivo",
    imperative: "Imperativo",
    participle: "Particípio",
    "infinitive absolute": "Infinitivo Absoluto",
    "infinitive construct": "Infinitivo Construto",
  };
  return map[tense] || tense;
}

function formatVoice(voice: string): string {
  const map: Record<string, string> = {
    active: "Ativa",
    middle: "Média",
    passive: "Passiva",
  };
  return map[voice] || voice;
}

function formatMood(mood: string): string {
  const map: Record<string, string> = {
    indicative: "Indicativo",
    subjunctive: "Subjuntivo",
    optative: "Optativo",
    imperative: "Imperativo",
    infinitive: "Infinitivo",
    participle: "Particípio",
  };
  return map[mood] || mood;
}

function formatStem(stem: string): string {
  const map: Record<string, string> = {
    qal: "Qal",
    niphal: "Niphal",
    piel: "Piel",
    pual: "Pual",
    hiphil: "Hiphil",
    hophal: "Hophal",
    hithpael: "Hithpael",
    polel: "Polel",
    polal: "Polal",
    hithpolel: "Hithpolel",
    poel: "Poel",
    poal: "Poal",
    palel: "Palel",
    pulal: "Pulal",
    "qal passive": "Qal Passivo",
    pilpel: "Pilpel",
    polpal: "Polpal",
    hithpalpel: "Hithpalpel",
    nithpael: "Nithpael",
  };
  return map[stem] || stem;
}
