import { LibraryLayout } from "@/components/LibraryLayout";
import { BookOpen, Users, BookText, Tag, Music, Play, Quote, BookMarked, ChevronRight, Book } from "lucide-react";
import { Link } from "wouter";

// Dados de exemplo para a página inicial
const featuredSermon = {
  title: "O Retorno da Glória de Deus",
  speaker: "Bill McLeod",
  topic: "Glória de Deus",
  reference: "2CO 3:6",
  description: "Neste sermão, o orador compartilha um poderoso testemunho de uma reunião onde a glória de Deus foi experimentada. Tudo começou com uma pessoa orando e logo outras se juntaram, resultando em um poderoso derramamento do Espírito Santo.",
  downloads: "17 mil",
};

const featuredVerse = {
  text: "Para isso Ele vos chamou por meio do nosso evangelho, para que participeis da glória de nosso Senhor Jesus Cristo.",
  reference: "2 Tessalonicenses 2:14",
};

const featuredQuote = {
  text: "Deus nunca tem pressa. Não há prazos que Ele precise cumprir. Saber disso já acalma nossos espíritos e relaxa nossos nervos.",
  author: "AW Tozer",
};

// Dados para a barra lateral
const featuredSpeakers = [
  { name: "AW Tozer", initials: "AT" },
  { name: "Art Katz", initials: "AK" },
  { name: "Bill McLeod", initials: "BM" },
  { name: "Carter Conlon", initials: "CC" },
  { name: "Chuck Smith", initials: "CS" },
  { name: "David Wilkerson", initials: "DW" },
  { name: "Keith Daniel", initials: "KD" },
  { name: "Leonard Ravenhill", initials: "LR" },
  { name: "Paris Reidhead", initials: "PR" },
  { name: "Paul Washer", initials: "PW" },
  { name: "Zac Poonen", initials: "ZP" },
  { name: "Jim Cymbala", initials: "JC" },
];

const popularTopics = [
  "Cristo", "Amor", "Graça", "Pecado", "Fé", "Salvação",
  "Esperança", "Arrependimento", "Perdão", "Espírito Santo",
  "Oração", "Obediência", "Discipulado", "Adoração", "Alegria",
  "Evangelismo", "Santificação", "Ressurreição", "Verdade", "Paz"
];

const popularVerses = [
  "Gênesis 28:15", "Êxodo 14:14", "Deuteronômio 31:6", "2 Samuel 22:31",
  "Salmo 16:11", "Provérbios 18:10", "Isaías 40:31", "Jeremias 33:3",
  "Mateus 11:28", "João 14:27", "João 3:16", "Romanos 8:28",
  "1 Coríntios 10:13", "Apocalipse 3:20"
];

export default function LibraryHome() {
  return (
    <LibraryLayout>
      <div className="flex gap-6">
        {/* Coluna principal (2/3) */}
        <div className="flex-1 space-y-6">
          {/* Sermão em destaque */}
          <div className="bg-background border border-border rounded-lg p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm text-blue-600 font-medium">
              <BookMarked className="w-4 h-4" />
              Sermão em Destaque
            </div>
            
            <div className="flex gap-4">
              {/* Placeholder para foto do pregador */}
              <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-8 h-8 text-muted-foreground/50" />
              </div>
              
              <div className="flex-1 space-y-2">
                <h3 className="text-lg font-semibold text-foreground">
                  {featuredSermon.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Por {featuredSermon.speaker}
                </p>
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs rounded">
                    {featuredSermon.topic}
                  </span>
                  <span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded">
                    {featuredSermon.reference}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {featuredSermon.description}
                </p>
              </div>
              
              {/* Botão de play */}
              <div className="flex items-center">
                <button className="w-11 h-11 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center transition-colors">
                  <Play className="w-5 h-5 ml-0.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Versículo em destaque */}
          <div className="bg-background border border-border rounded-lg p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm text-blue-600 font-medium">
              <Quote className="w-4 h-4" />
              Versículo em Destaque
            </div>
            
            <blockquote className="text-foreground italic leading-relaxed">
              "{featuredVerse.text}"
            </blockquote>
            
            <p className="text-sm text-blue-600 font-medium">
              — {featuredVerse.reference}
            </p>
          </div>

          {/* Citação inspiradora */}
          <div className="bg-background border border-border rounded-lg p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm text-blue-600 font-medium">
              <Quote className="w-4 h-4" />
              Citação em Destaque
            </div>
            
            <blockquote className="text-foreground italic leading-relaxed">
              "{featuredQuote.text}"
            </blockquote>
            
            <p className="text-sm text-blue-600 font-medium">
              — {featuredQuote.author}
            </p>
          </div>

          {/* Bíblias Online */}
          <div className="bg-background border border-border rounded-lg p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm text-blue-600 font-medium">
              <Book className="w-4 h-4" />
              Bíblias Online
            </div>
            
            <div className="flex flex-wrap gap-2">
              {["Almeida Revista e Atualizada", "Almeida Revista e Corrigida", "Nova Versão Internacional", "King James Version", "New American Standard", "English Standard Version"].map((bible) => (
                <span key={bible} className="px-2 py-1 bg-muted hover:bg-muted/80 text-muted-foreground text-xs rounded cursor-pointer transition-colors">
                  {bible}
                </span>
              ))}
            </div>
            
            <Link href="/" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium">
              Ver mais Bíblias <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Outros conteúdos em destaque */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground">Outros Conteúdos em Destaque</h3>
            <div className="grid grid-cols-2 gap-4">
              <Link href="/library/sermons">
                <div className="bg-background border border-border rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Sermão Anterior</div>
                  <div className="w-full h-24 bg-muted rounded mb-3 flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-muted-foreground/50" />
                  </div>
                  <h4 className="font-medium text-sm text-foreground group-hover:text-blue-600 transition-colors line-clamp-1">
                    Uma Nova Atitude Para Com as Pessoas
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">por Francis Chan</p>
                  <p className="text-xs text-muted-foreground">vídeo • 28K views</p>
                </div>
              </Link>
              
              <Link href="/library/books">
                <div className="bg-background border border-border rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Blog em Destaque</div>
                  <div className="w-full h-24 bg-muted rounded mb-3 flex items-center justify-center">
                    <BookText className="w-8 h-8 text-muted-foreground/50" />
                  </div>
                  <h4 className="font-medium text-sm text-foreground group-hover:text-blue-600 transition-colors line-clamp-1">
                    Um Novo Capítulo para SermonIndex
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">por Greg Gordon</p>
                  <p className="text-xs text-muted-foreground">blog</p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Barra lateral (1/3) */}
        <div className="w-72 space-y-5 flex-shrink-0">
          {/* Banner de destaque */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-5 text-white">
            <p className="text-sm opacity-90">Acesse mais de</p>
            <p className="text-2xl font-bold">1 milhão de páginas</p>
            <p className="text-sm opacity-90 mt-1">Conteúdo bíblico e sermões para uso gratuito.</p>
            <Link href="/library/sermons">
              <button className="mt-3 px-4 py-2 bg-white/20 hover:bg-white/30 rounded text-sm font-medium transition-colors">
                Comece aqui
              </button>
            </Link>
          </div>

          {/* Sermões por Pregador */}
          <div className="bg-background border border-border rounded-lg p-4 space-y-3">
            <h3 className="text-sm font-medium text-foreground">Sermões por Pregador</h3>
            
            <div className="grid grid-cols-4 gap-2">
              {featuredSpeakers.slice(0, 12).map((speaker) => (
                <Link key={speaker.name} href="/library/speakers">
                  <div className="text-center group cursor-pointer">
                    <div className="w-12 h-12 mx-auto rounded-full bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground group-hover:bg-blue-100 group-hover:text-blue-600 dark:group-hover:bg-blue-900/30 transition-colors">
                      {speaker.initials}
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1 line-clamp-1 group-hover:text-blue-600 transition-colors">
                      {speaker.name.split(' ').slice(-1)[0]}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            
            <Link href="/library/speakers" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium">
              Ver todos os pregadores <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Sermões por Tópico */}
          <div className="bg-background border border-border rounded-lg p-4 space-y-3">
            <h3 className="text-sm font-medium text-foreground">Sermões por Tópico</h3>
            
            <div className="flex flex-wrap gap-1.5">
              {popularTopics.map((topic) => (
                <Link key={topic} href="/library/topics">
                  <span className="px-2 py-1 bg-muted hover:bg-blue-100 dark:hover:bg-blue-900/30 text-muted-foreground hover:text-blue-600 text-xs rounded cursor-pointer transition-colors">
                    {topic}
                  </span>
                </Link>
              ))}
            </div>
            
            <Link href="/library/topics" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium">
              Ver todos os tópicos <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Sermões por Versículo */}
          <div className="bg-background border border-border rounded-lg p-4 space-y-3">
            <h3 className="text-sm font-medium text-foreground">Sermões por Versículo</h3>
            
            <div className="flex flex-wrap gap-1.5">
              {popularVerses.map((verse) => (
                <Link key={verse} href="/library/sermons">
                  <span className="px-2 py-1 bg-muted hover:bg-blue-100 dark:hover:bg-blue-900/30 text-muted-foreground hover:text-blue-600 text-xs rounded cursor-pointer transition-colors">
                    {verse}
                  </span>
                </Link>
              ))}
            </div>
            
            <Link href="/library/sermons" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium">
              Ver mais versículos <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </LibraryLayout>
  );
}
