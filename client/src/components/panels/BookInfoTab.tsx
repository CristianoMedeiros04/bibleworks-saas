import { useState, useMemo } from "react";
import { useUIStore } from "@/stores/uiStore";
import { 
  BookOpen, 
  User, 
  History, 
  List, 
  Lightbulb, 
  Users, 
  MapPin, 
  Link2, 
  FileText, 
  HelpCircle, 
  Heart,
  ChevronDown,
  ChevronRight,
  Info,
  TreePine
} from "lucide-react";
import { cn } from "@/lib/utils";
import booksInfo from "@/data/booksInfo.json";
import { BibleBooksInfo, BookInfo } from "@/types/bookInfo";
import { BookOutlineTab } from "./BookOutlineTab";

// Mapeamento de nomes de livros em português para inglês
const bookNameMapping: Record<string, string> = {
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
  "Cantares": "Song of Solomon",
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
  "Miquéias": "Micah",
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
  "Filemom": "Philemon",
  "Hebreus": "Hebrews",
  "Tiago": "James",
  "1 Pedro": "1 Peter",
  "2 Pedro": "2 Peter",
  "1 João": "1 John",
  "2 João": "2 John",
  "3 João": "3 John",
  "Judas": "Jude",
  "Apocalipse": "Revelation",
};

interface SectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function Section({ title, icon, children, defaultOpen = false }: SectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  return (
    <div className="border border-border/50 rounded-lg overflow-hidden mb-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-2 p-3 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
      >
        <span className="text-primary">{icon}</span>
        <span className="font-medium text-sm flex-1">{title}</span>
        {isOpen ? (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        )}
      </button>
      {isOpen && (
        <div className="p-3 text-sm space-y-2 bg-background">
          {children}
        </div>
      )}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string | string[] | undefined }) {
  if (!value || (Array.isArray(value) && value.length === 0)) return null;
  
  return (
    <div className="py-1">
      <span className="font-medium text-muted-foreground">{label}:</span>{" "}
      <span className="text-foreground">
        {Array.isArray(value) ? value.join(", ") : value}
      </span>
    </div>
  );
}

function ListItems({ items }: { items: string[] | undefined }) {
  if (!items || items.length === 0) return null;
  
  return (
    <ul className="list-disc list-inside space-y-1 text-foreground">
      {items.map((item, index) => (
        <li key={index} className="text-sm">{item}</li>
      ))}
    </ul>
  );
}

export function BookInfoTab() {
  const { currentReference } = useUIStore();
  
  // Converter nome do livro para inglês
  const englishBookName = bookNameMapping[currentReference.book] || currentReference.book;
  
  // Obter informações do livro atual
  const bookInfo = (booksInfo as BibleBooksInfo)[englishBookName] as BookInfo | undefined;

  // Se não houver bookInfo, mostrar apenas o outline estrutural
  if (!bookInfo) {
    return (
      <div className="space-y-1 pb-4">
        {/* Cabeçalho do Livro */}
        <div className="p-3 bg-primary/5 rounded-lg border border-primary/20 mb-3">
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="font-bold text-lg">{currentReference.book}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Informações detalhadas em desenvolvimento
          </p>
        </div>

        {/* 0. Outline Estrutural - sempre disponível */}
        <Section title="0. Outline Estrutural" icon={<TreePine className="h-4 w-4" />} defaultOpen={true}>
          <BookOutlineTab />
        </Section>
      </div>
    );
  }

  const { identity, authorship, context, structure, theology, characters, geography, intertextuality, textualCriticism, difficulties, applications } = bookInfo;

  return (
    <div className="space-y-1 pb-4">
      {/* Cabeçalho do Livro */}
      <div className="p-3 bg-primary/5 rounded-lg border border-primary/20 mb-3">
        <div className="flex items-center gap-2 mb-1">
          <BookOpen className="h-5 w-5 text-primary" />
          <span className="font-bold text-lg">{identity.namePT}</span>
          <span className="text-muted-foreground text-sm">({identity.abbreviation})</span>
        </div>
        <p className="text-xs text-muted-foreground">
          {identity.nameOriginal} • {identity.testament} • {identity.canonicalCategory}
        </p>
      </div>

      {/* 0. Outline Estrutural */}
      <Section title="0. Outline Estrutural" icon={<TreePine className="h-4 w-4" />} defaultOpen={false}>
        <BookOutlineTab />
      </Section>

      {/* A. Identidade do Livro */}
      <Section title="A. Identidade do Livro" icon={<BookOpen className="h-4 w-4" />} defaultOpen={false}>
        <InfoItem label="Nome em Português" value={identity.namePT} />
        <InfoItem label="Nome em Inglês" value={identity.nameEN} />
        <InfoItem label="Nome Original" value={identity.nameOriginal} />
        <InfoItem label="Sigla" value={identity.abbreviation} />
        <InfoItem label="Testamento" value={identity.testament === "AT" ? "Antigo Testamento" : "Novo Testamento"} />
        <InfoItem label="Categoria Canônica" value={identity.canonicalCategory} />
        <InfoItem label="Gênero Principal" value={identity.primaryGenre} />
        <InfoItem label="Gêneros Secundários" value={identity.secondaryGenres} />
        <InfoItem label="Forma Literária" value={identity.dominantForm} />
      </Section>

      {/* B. Autoria e Origem */}
      <Section title="B. Autoria e Origem" icon={<User className="h-4 w-4" />}>
        <InfoItem label="Autor (Tradição)" value={authorship.authorTradition} />
        <InfoItem label="Autor (Hipóteses Acadêmicas)" value={authorship.authorAcademic} />
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Evidências Internas:</span>
          <ListItems items={authorship.internalEvidence} />
        </div>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Evidências Externas:</span>
          <ListItems items={authorship.externalEvidence} />
        </div>
        <InfoItem label="Local de Composição" value={authorship.placeOfComposition} />
        <InfoItem label="Data (Faixa)" value={authorship.dateRange} />
        <InfoItem label="Data (Tradição)" value={authorship.dateTradition} />
        <InfoItem label="Situação do Autor" value={authorship.authorSituation} />
        <InfoItem label="Língua Original" value={authorship.originalLanguage} />
        <InfoItem label="Público-Alvo" value={authorship.targetAudience} />
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Propósito:</span>
          <p className="text-foreground mt-1">{authorship.purpose}</p>
        </div>
      </Section>

      {/* C. Contexto Histórico e Cultural */}
      <Section title="C. Contexto Histórico e Cultural" icon={<History className="h-4 w-4" />}>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Cenário Histórico:</span>
          <p className="text-foreground mt-1">{context.historicalSetting}</p>
        </div>
        <InfoItem label="Linha do Tempo" value={context.timelineApprox} />
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Contexto Político:</span>
          <p className="text-foreground mt-1">{context.politicalContext}</p>
        </div>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Contexto Social:</span>
          <p className="text-foreground mt-1">{context.socialContext}</p>
        </div>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Contexto Religioso:</span>
          <p className="text-foreground mt-1">{context.religiousContext}</p>
        </div>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Práticas Culturais:</span>
          <ListItems items={context.culturalPractices} />
        </div>
        <InfoItem label="Geografia Chave" value={context.keyGeography} />
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Arqueologia:</span>
          <p className="text-foreground mt-1">{context.archaeologyNotes}</p>
        </div>
      </Section>

      {/* D. Estrutura do Livro */}
      <Section title="D. Estrutura do Livro" icon={<List className="h-4 w-4" />}>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Estrutura Macro:</span>
          <div className="mt-2 space-y-2">
            {structure.macroStructure.map((section, index) => (
              <div key={index} className="border-l-2 border-primary/30 pl-3">
                <div className="font-medium">{section.title}</div>
                <div className="text-xs text-muted-foreground">{section.reference}</div>
                {section.description && <div className="text-sm mt-1">{section.description}</div>}
                {section.subsections && (
                  <div className="ml-3 mt-1 space-y-1">
                    {section.subsections.map((sub, subIndex) => (
                      <div key={subIndex} className="text-sm">
                        <span className="text-muted-foreground">•</span> {sub.title} <span className="text-xs text-muted-foreground">({sub.reference})</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground">Viradas Narrativas:</span>
          <div className="mt-2 space-y-2">
            {structure.turningPoints.map((tp, index) => (
              <div key={index} className="flex gap-2 text-sm">
                <span className="text-primary font-mono text-xs">{tp.reference}</span>
                <span>{tp.description}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground">Palavras-Chave:</span>
          <div className="mt-2 grid grid-cols-1 gap-2">
            {structure.keyWords.map((kw, index) => (
              <div key={index} className="bg-muted/30 p-2 rounded text-sm">
                <div className="font-medium">{kw.word} {kw.hebrewGreek && <span className="text-muted-foreground">({kw.hebrewGreek})</span>}</div>
                <div className="text-xs text-muted-foreground">{kw.occurrences} ocorrências</div>
                <div className="text-sm mt-1">{kw.significance}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground">Padrões Repetitivos:</span>
          <ListItems items={structure.repetitivePatterns} />
        </div>
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground">Recursos Literários:</span>
          <ListItems items={structure.literaryDevices} />
        </div>
      </Section>

      {/* E. Teologia e Temas */}
      <Section title="E. Teologia e Temas" icon={<Lightbulb className="h-4 w-4" />}>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Temas Centrais:</span>
          <ListItems items={theology.centralThemes} />
        </div>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Temas Secundários:</span>
          <ListItems items={theology.secondaryThemes} />
        </div>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Doutrinas Enfatizadas:</span>
          <ListItems items={theology.emphasizedDoctrines} />
        </div>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Retrato de Deus:</span>
          <ListItems items={theology.portraitOfGod} />
        </div>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Cristologia:</span>
          <p className="text-foreground mt-1">{theology.christology}</p>
        </div>
        {theology.pneumatology && (
          <div className="py-1">
            <span className="font-medium text-muted-foreground">Pneumatologia:</span>
            <p className="text-foreground mt-1">{theology.pneumatology}</p>
          </div>
        )}
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Pecado, Aliança e Redenção:</span>
          <p className="text-foreground mt-1">{theology.sinCovenantRedemption}</p>
        </div>
        {theology.kingdomOfGod && (
          <div className="py-1">
            <span className="font-medium text-muted-foreground">Reino de Deus:</span>
            <p className="text-foreground mt-1">{theology.kingdomOfGod}</p>
          </div>
        )}
      </Section>

      {/* F. Personagens e Grupos */}
      <Section title="F. Personagens e Grupos" icon={<Users className="h-4 w-4" />}>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Personagens Principais:</span>
          <div className="mt-2 space-y-3">
            {characters.mainCharacters.map((char, index) => (
              <div key={index} className="bg-muted/30 p-2 rounded">
                <div className="font-medium">{char.name}</div>
                <div className="text-xs text-primary">{char.role}</div>
                <div className="text-sm mt-1">{char.description}</div>
                <div className="text-xs text-muted-foreground mt-1">Refs: {char.references.join(", ")}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground">Personagens Secundários:</span>
          <div className="mt-2 space-y-2">
            {characters.secondaryCharacters.map((char, index) => (
              <div key={index} className="text-sm">
                <span className="font-medium">{char.name}</span> - {char.role}
              </div>
            ))}
          </div>
        </div>
        <InfoItem label="Grupos Sociais/Religiosos" value={characters.socialReligiousGroups} />
        <InfoItem label="Nações Envolvidas" value={characters.nationsInvolved} />
      </Section>

      {/* G. Geografia e Lugares */}
      <Section title="G. Geografia e Lugares" icon={<MapPin className="h-4 w-4" />}>
        <InfoItem label="Lugares Principais" value={geography.mainPlaces} />
        <div className="py-1 mt-2">
          <span className="font-medium text-muted-foreground">Lugares Mencionados:</span>
          <div className="mt-2 space-y-2">
            {geography.placesmentioned.slice(0, 5).map((place, index) => (
              <div key={index} className="text-sm">
                <span className="font-medium">{place.name}</span>
                {place.significance && <span className="text-muted-foreground"> - {place.significance}</span>}
                <div className="text-xs text-muted-foreground">Refs: {place.references.join(", ")}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground">Rotas/Viagens:</span>
          <div className="mt-2 space-y-2">
            {geography.routes.map((route, index) => (
              <div key={index} className="text-sm">
                <span className="font-medium">{route.name}</span>
                <div className="text-muted-foreground">{route.description}</div>
              </div>
            ))}
          </div>
        </div>
        <InfoItem label="Ambientes" value={geography.environments} />
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground">Lugares Teológicos:</span>
          <div className="mt-2 space-y-2">
            {geography.theologicalPlaces.map((place, index) => (
              <div key={index} className="bg-muted/30 p-2 rounded text-sm">
                <div className="font-medium">{place.name}</div>
                <div>{place.theologicalMeaning}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* H. Intertextualidade e Conexões */}
      <Section title="H. Intertextualidade e Conexões" icon={<Link2 className="h-4 w-4" />}>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Tipologia (AT → NT):</span>
          <div className="mt-2 space-y-2">
            {intertextuality.typology.map((typ, index) => (
              <div key={index} className="bg-muted/30 p-2 rounded text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{typ.type}</span>
                  <span className="text-muted-foreground">→</span>
                  <span className="font-medium text-primary">{typ.antitype}</span>
                </div>
                <div className="text-muted-foreground mt-1">{typ.description}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground">Cumprimentos Proféticos:</span>
          <div className="mt-2 space-y-2">
            {intertextuality.propheticFulfillments.map((pf, index) => (
              <div key={index} className="text-sm border-l-2 border-primary/30 pl-3">
                <div><span className="text-muted-foreground">Profecia:</span> {pf.prophecy} ({pf.prophecyReference})</div>
                <div><span className="text-muted-foreground">Cumprimento:</span> {pf.fulfillment} ({pf.fulfillmentReference})</div>
              </div>
            ))}
          </div>
        </div>
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground">Ecos de Alianças:</span>
          <ListItems items={intertextuality.covenantEchoes} />
        </div>
      </Section>

      {/* I. Crítica Textual */}
      <Section title="I. Crítica Textual e Transmissão" icon={<FileText className="h-4 w-4" />}>
        <InfoItem label="Principais Manuscritos" value={textualCriticism.mainManuscripts} />
        <div className="py-1 mt-2">
          <span className="font-medium text-muted-foreground">Variantes Relevantes:</span>
          <div className="mt-2 space-y-2">
            {textualCriticism.relevantVariants.map((variant, index) => (
              <div key={index} className="text-sm">
                <span className="font-mono text-primary">{variant.reference}</span>
                <span className={cn(
                  "ml-2 text-xs px-1 rounded",
                  variant.significance === "alta" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" :
                  variant.significance === "média" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300" :
                  "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                )}>
                  {variant.significance}
                </span>
                <div className="text-muted-foreground">{variant.description}</div>
              </div>
            ))}
          </div>
        </div>
        <InfoItem label="Passagens Disputadas" value={textualCriticism.disputedPassages} />
      </Section>

      {/* J. Passagens Difíceis */}
      <Section title="J. Passagens Difíceis e Debates" icon={<HelpCircle className="h-4 w-4" />}>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Textos de Difícil Interpretação:</span>
          <div className="mt-2 space-y-3">
            {difficulties.difficultTexts.map((dt, index) => (
              <div key={index} className="bg-muted/30 p-3 rounded">
                <div className="font-medium text-primary">{dt.reference}</div>
                <div className="text-sm mt-1">{dt.issue}</div>
                <div className="mt-2 space-y-1">
                  {dt.interpretations.map((interp, i) => (
                    <div key={i} className="text-sm pl-3 border-l border-border">
                      <span className="font-medium">{interp.view}:</span> {interp.description}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground">Controvérsias Teológicas:</span>
          <div className="mt-2 space-y-2">
            {difficulties.theologicalControversies.map((tc, index) => (
              <div key={index} className="text-sm">
                <div className="font-medium">{tc.topic}</div>
                <div className="text-muted-foreground">{tc.description}</div>
                <div className="text-xs mt-1">Posições: {tc.positions.join(" | ")}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* K. Aplicações e Síntese */}
      <Section title="K. Aplicações e Síntese" icon={<Heart className="h-4 w-4" />}>
        <div className="py-1">
          <span className="font-medium text-muted-foreground">Mensagem Central (resumo):</span>
          <p className="text-foreground mt-1 font-medium">{applications.centralMessageShort}</p>
        </div>
        <div className="py-1 mt-2">
          <span className="font-medium text-muted-foreground">Mensagem Central (expandida):</span>
          <p className="text-foreground mt-1">{applications.centralMessageLong}</p>
        </div>
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground">Aplicações Principais:</span>
          <ListItems items={applications.mainApplications} />
        </div>
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground text-amber-600 dark:text-amber-400">⚠️ Alertas de Mau Uso:</span>
          <ListItems items={applications.misreadingWarnings} />
        </div>
        <div className="py-1 mt-3 bg-green-50 dark:bg-green-900/20 p-3 rounded">
          <span className="font-medium text-green-700 dark:text-green-300">💚 Consolo e Encorajamento:</span>
          <p className="text-foreground mt-1">{applications.comfortEncouragement}</p>
        </div>
        <div className="py-1 mt-3">
          <span className="font-medium text-muted-foreground">Chamados Éticos:</span>
          <ListItems items={applications.ethicalCalls} />
        </div>
      </Section>
    </div>
  );
}
