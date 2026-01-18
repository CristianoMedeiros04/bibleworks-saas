import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AudioPlayerProvider } from "./contexts/AudioPlayerContext";
import { GlobalAudioPlayer } from "./components/GlobalAudioPlayer";
import Home from "./pages/Home";
import LibraryHome from "./pages/library/LibraryHome";
import SpeakersPage from "./pages/library/SpeakersPage";
import SpeakerDetailPage from "./pages/library/SpeakerDetailPage";
import SermonsPage from "./pages/library/SermonsPage";
import SermonDetailPage from "./pages/library/SermonDetailPage";
import BooksPage from "./pages/library/BooksPage";
import BookReaderPage from "./pages/library/BookReaderPage";
import TopicsPage from "./pages/library/TopicsPage";
import TopicDetailPage from "./pages/library/TopicDetailPage";
import SongsPage from "./pages/library/SongsPage";
import ArtistSongsPage from "./pages/library/ArtistSongsPage";
import AtlasInterativo from "./pages/AtlasInterativo";
import GenealogiasBiblicas from "./pages/GenealogiasBiblicas";
import MapaInterativo from "./pages/MapaInterativo";
import PalestinaEmPerfil from "./pages/PalestinaEmPerfil";
import CalendarioAgricola from "./pages/CalendarioAgricola";
import LaboratorioMundoBiblico from "./pages/LaboratorioMundoBiblico";
import PainelExpositivo from "./pages/PainelExpositivo";
import { PainelApologetico } from "./pages/PainelApologetico";
import PainelDevocional from "./pages/PainelDevocional";
import PainelTematico from "./pages/PainelTematico";
import LeituraBiblica from "./pages/LeituraBiblica";
import TimelinesPage from "./pages/TimelinesPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/leitura-biblica" component={LeituraBiblica} />
      <Route path="/library" component={LibraryHome} />
      <Route path="/library/sermons" component={SermonsPage} />
      <Route path="/library/sermon/:id" component={SermonDetailPage} />
      <Route path="/library/speakers" component={SpeakersPage} />
      <Route path="/library/speaker/:slug" component={SpeakerDetailPage} />
      <Route path="/library/books" component={BooksPage} />
      <Route path="/library/book/:id" component={BookReaderPage} />
      <Route path="/library/topics" component={TopicsPage} />
      <Route path="/library/topic/:slug" component={TopicDetailPage} />
      <Route path="/library/songs" component={SongsPage} />
      <Route path="/library/artist/:slug" component={ArtistSongsPage} />
      <Route path="/atlas-interativo" component={AtlasInterativo} />
      <Route path="/genealogias-biblicas" component={GenealogiasBiblicas} />
      <Route path="/mapa-interativo" component={MapaInterativo} />
      <Route path="/palestina-em-perfil" component={PalestinaEmPerfil} />
      <Route path="/calendario-agricola" component={CalendarioAgricola} />
      <Route path="/laboratorio-mundo-biblico" component={LaboratorioMundoBiblico} />
      <Route path="/painel-expositivo" component={PainelExpositivo} />
      <Route path="/painel-apologetico" component={PainelApologetico} />
      <Route path="/painel-devocional" component={PainelDevocional} />
      <Route path="/painel-tematico" component={PainelTematico} />
      <Route path="/timelines" component={TimelinesPage} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <AudioPlayerProvider>
          <TooltipProvider>
            <Toaster position="bottom-right" />
            <Router />
            <GlobalAudioPlayer />
          </TooltipProvider>
        </AudioPlayerProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
