# CHANGELOG - Treasure (BibleWorks SaaS)

## Versão Atual - 26 de Dezembro de 2025

### 🎯 Resumo Executivo

**Treasure** é uma plataforma completa de estudo bíblico desenvolvida com tecnologias modernas (React 19, Tailwind 4, tRPC 11, Express 4). A aplicação oferece recursos avançados de leitura, pesquisa, comparação de versões bíblicas, análise exegética, biblioteca de recursos cristãos e ferramentas de estudo interativas.

---

## 📋 Mudanças Principais (26 de Dezembro de 2025)

### ✅ **Criação da Página "Leitura Bíblica" Simplificada** (26/12/2025)

#### Estrutura de Páginas:
1. **Painel Exegético** (rota "/") - **MANTIDO INTACTO**
   - Layout completo com 3 painéis redimensionáveis
   - Search Window (esquerda)
   - Browse Window (centro)
   - Analysis Window (direita)
   - Menu flutuante com ferramentas
   
2. **Leitura Bíblica** (rota "/leitura-biblica") - **NOVA PÁGINA SIMPLIFICADA**
   - ✅ Apenas painel central (Browse Window)
   - ✅ Sem menu flutuante
   - ✅ Sem painéis laterais
   - ✅ Título: "Painel de Leitura"
   - ✅ Foco total na experiência de leitura

#### Funcionalidades da Página Leitura Bíblica:
- **Modos de visualização**: Leitura (versão única) e Comparação (múltiplas versões)
- **Navegação simplificada**: Seletor de versão e referência bíblica
- **Configurações de texto**: Fonte, tamanho, espaçamento
- **Modo rolagem vertical**: Leitura contínua sem paginação
- **Versões paralelas**: Comparar múltiplas traduções lado a lado
- **Drag and drop**: Reordenar versões no modo comparação

#### Arquivos Modificados:
- `client/src/pages/LeituraBiblica.tsx` - Página simplificada criada
- `client/src/App.tsx` - Rota "/leitura-biblica" mantida
- `todo.md` - Tarefas atualizadas

---

### ✅ **Degradê Treasure no Botão "Aplicar"** (26/12/2025)

#### Mudanças Implementadas:
- **Fundo com degradê azul-ciano** (bg-gradient-to-r from-blue-500 to-cyan-500)
- **Hover com degradê mais escuro** (hover:from-blue-600 hover:to-cyan-600)
- **Texto em branco** (text-white) para contraste perfeito
- **Consistência visual** com outros elementos destacados (sliders, toggles)

#### Arquivos Modificados:
- `client/src/components/TextSettingsDialog.tsx` - Botão "Aplicar" atualizado

---

### ✅ **Sistema de Destaques e Anotações** (16/12/2025)

#### Funcionalidades Implementadas:
1. **Seleção de texto com mouse** - Como no Microsoft Word
2. **Menu de contexto** - Botão direito oferece opções "Realçar" e "Anotar"
3. **Seleção multi-versículo** - Permite selecionar através de vários versículos
4. **Editor TipTap** - Editor rich-text para anotações com formatação
5. **CRUD completo** - Criar, ler, atualizar e deletar anotações
6. **Exibição na Analysis Window** - Aba "Notas Pessoais" mostra todas as anotações

#### Arquivos Criados/Modificados:
- `drizzle/schema.ts` - Tabelas `user_highlights` e `user_annotations`
- `server/routers.ts` - Endpoints CRUD para anotações e destaques
- `client/src/components/AnnotationEditor.tsx` - Editor de anotações
- `client/src/components/AnnotationDisplay.tsx` - Visualizador de anotações
- `client/src/pages/BrowseWindow.tsx` - Integração de seleção e menu de contexto

---

### ✅ **Módulo Biblioteca - Integração SermonIndex API** (16/12/2025)

#### Funcionalidades Implementadas:
1. **Página Home da Biblioteca** - Featured Sermon, Verse, Quote
2. **Seções Speakers** - Lista de pregadores com busca e detalhes
3. **Seções Sermons** - Filtros (Top, Featured, Recently Uploaded) e busca
4. **Seções Books** - Lista de livros cristãos com leitor integrado
5. **Seções Topics** - Tópicos populares e lista completa
6. **Seções Songs** - Artistas e hinos com player de áudio

#### Arquivos Criados:
- `client/src/services/sermonIndexApi.ts` - Serviço de API
- `client/src/pages/library/LibraryHome.tsx` - Página principal
- `client/src/pages/library/SpeakersPage.tsx` - Página de pregadores
- `client/src/pages/library/SpeakerDetailPage.tsx` - Detalhes do pregador
- `client/src/pages/library/SermonsPage.tsx` - Página de sermões
- `client/src/pages/library/SermonDetailPage.tsx` - Player de sermão
- `client/src/pages/library/BooksPage.tsx` - Página de livros
- `client/src/pages/library/BookReaderPage.tsx` - Leitor de livros
- `client/src/pages/library/TopicsPage.tsx` - Página de tópicos
- `client/src/pages/library/TopicDetailPage.tsx` - Detalhes do tópico
- `client/src/pages/library/SongsPage.tsx` - Página de músicas
- `client/src/pages/library/ArtistSongsPage.tsx` - Músicas do artista
- `client/src/components/LibraryLayout.tsx` - Layout da biblioteca
- `client/src/components/GlobalAudioPlayer.tsx` - Player de áudio global
- `client/src/contexts/AudioPlayerContext.tsx` - Contexto do player

---

### ✅ **Sistema de Pesquisa Funcional** (16/12/2025)

#### Funcionalidades Implementadas:
1. **Busca real no backend** - Conectada às versões do Browse Window
2. **Filtro por livros** - Todos, Antigo Testamento, Novo Testamento, livros individuais
3. **Tipos de pesquisa** - Todos os Termos (AND), Qualquer Termo (OR)
4. **Integração Search ↔ Browse** - Clique no resultado navega para o versículo
5. **Destaque de palavras** - Palavras pesquisadas destacadas em azul no Browse Window
6. **Botão de limpar** - Lupa vira botão vermelho após pesquisa
7. **Mensagem convidativa** - "Pesquise na Bíblia" quando não há resultados

#### Arquivos Modificados:
- `server/routers.ts` - Endpoint `searchBible` implementado
- `client/src/components/panels/SearchWindow.tsx` - Integração com backend
- `client/src/components/panels/BrowseWindow.tsx` - Função `highlightSearchTerm`

---

### ✅ **Modo Rolagem Vertical** (16/12/2025)

#### Funcionalidades Implementadas:
1. **Exibição contínua** - Texto sem paginação por capítulo
2. **Detecção de versículo visível** - Intersection Observer atualiza referência automaticamente
3. **Ocultar setas de paginação** - Quando modo rolagem ativo
4. **Atualização automática** - Campos de livro/capítulo/versículo ao rolar
5. **Cabeçalhos de capítulo** - Títulos elegantes com degradê Treasure

#### Arquivos Modificados:
- `client/src/components/panels/BrowseWindow.tsx` - Implementação do modo rolagem
- `client/src/stores/uiStore.ts` - Estado `scrollMode`
- `client/src/pages/LeituraBiblica.tsx` - Modo rolagem na página simplificada

---

### ✅ **Configurações de Texto** (16/12/2025)

#### Funcionalidades Implementadas:
1. **Seleção de fontes** - 5 fontes serifadas para leitura agradável
   - Georgia (padrão)
   - Merriweather
   - Crimson Text
   - Lora
   - Playfair Display
2. **Controle de tamanho** - Slider de 12px a 24px (padrão: 16px)
3. **Espaçamento entre versículos** - Slider de 0px a 32px (padrão: 8px)
4. **Modo rolagem vertical** - Switch para desativar paginação
5. **Botão "Aplicar"** - Configurações só salvas ao clicar (com degradê Treasure)
6. **Botão "Modo Padrão"** - Restaura valores padrão do sistema
7. **Preview em tempo real** - Visualização das mudanças antes de aplicar
8. **Persistência** - Configurações salvas no localStorage

#### Arquivos Criados:
- `client/src/components/TextSettingsDialog.tsx` - Dialog de configurações

---

### ✅ **Adaptações Analysis Window** (16/12/2025)

#### Mudanças Implementadas:
1. **Remoção de abas** - "Editor" e "Notes" removidas
2. **Novas abas adicionadas**:
   - **Livro** - Informações sobre o livro bíblico
   - **Capítulo** - Contexto do capítulo
   - **Notas Pessoais** - Anotações do usuário (funcional)
   - **Notas Compartilhadas** - Anotações públicas (futuro)
   - **Insights Teológicos** - Análises teológicas (futuro)
   - **Assistente Inteligente** - IA para estudo bíblico (futuro)

#### Arquivos Modificados:
- `client/src/components/panels/AnalysisWindow.tsx` - Atualização das abas

---

### ✅ **Ajustes de Design Treasure** (16/12/2025)

#### Mudanças Implementadas:
1. **Paleta de cores Treasure** - Degradê azul-ciano (from-blue-500 to-cyan-500)
2. **Botão dark/light mode** - Alternância de tema no header
3. **Header elegante** - Faixa mais grossa com logo e degradê
4. **Renomeação** - Projeto renomeado para "Treasure"
5. **Faixas padronizadas** - Altura uniforme (h-12) em todas as telas
6. **Cores neutras** - Branco/preto nas faixas secundárias (não azul)
7. **Ícones em degradê** - Ícones azul-ciano nos cabeçalhos das telas
8. **Botão selecionado** - Cor cinza claro (bg-muted) em vez de azul
9. **Margens laterais** - Aumentadas para melhor experiência de leitura (px-8)
10. **Dropdowns elegantes** - Borda com degradê Treasure
11. **Numeração sutil** - Versículos sem negrito, cor mais suave

#### Arquivos Modificados:
- `client/src/index.css` - Paleta de cores e temas
- `client/src/App.tsx` - Header e navegação
- `client/src/components/panels/SearchWindow.tsx` - Ícone e estilo
- `client/src/components/panels/BrowseWindow.tsx` - Ícone e estilo
- `client/src/components/panels/AnalysisWindow.tsx` - Ícone e estilo
- `client/src/components/MainLayout.tsx` - Layout principal

---

### ✅ **Integração com Banco de Dados Real** (15/12/2025)

#### Mudanças Implementadas:
1. **Substituição do banco** - Novo banco com versões ARA e ARC
2. **Remoção de mockups** - Todos os dados fake removidos
3. **Versão padrão** - ARA definida como padrão
4. **Language code** - Atualizado de "pt" para "Portuguese"
5. **Exibição completa** - Textos bíblicos exibidos completamente
6. **Versões reais** - Apenas versões do banco (ARA, ARC, NA28, WTT)

#### Arquivos Modificados:
- `drizzle/schema.ts` - Schema atualizado
- `server/db.ts` - Queries reais
- `server/routers.ts` - Endpoints conectados ao banco
- `client/src/components/BibleVersionSelectorV2.tsx` - Remoção de mockups

---

### ✅ **Estrutura Visual e Navegacional** (Fase 1)

#### Funcionalidades Implementadas:
1. **Layout de três painéis** - Search, Browse, Analysis redimensionáveis
2. **Menu superior horizontal** - File, View, Search, Tools, Resources, Window, Help
3. **Barra de ferramentas** - 30+ botões específicos
4. **Search Window** - Campo de pesquisa e resultados
5. **Browse Window** - Seletores de versão/livro/capítulo/versículo
6. **Analysis Window** - 18 abas (Analysis, Resources, X-Refs, Context, etc.)
7. **Estado global Zustand** - Gerenciamento de estado centralizado
8. **Tema visual profissional** - Design elegante para estudo bíblico
9. **Menu lateral hamburger** - Navegação entre painéis e recursos

---

## 🗂️ Estrutura do Projeto

### **Frontend** (`client/`)
```
client/
├── public/              # Assets estáticos
├── src/
│   ├── pages/          # Páginas principais
│   │   ├── Home.tsx                    # Painel Exegético (3 painéis)
│   │   ├── LeituraBiblica.tsx          # Painel de Leitura (simplificado)
│   │   ├── library/                    # Módulo Biblioteca
│   │   │   ├── LibraryHome.tsx
│   │   │   ├── SpeakersPage.tsx
│   │   │   ├── SpeakerDetailPage.tsx
│   │   │   ├── SermonsPage.tsx
│   │   │   ├── SermonDetailPage.tsx
│   │   │   ├── BooksPage.tsx
│   │   │   ├── BookReaderPage.tsx
│   │   │   ├── TopicsPage.tsx
│   │   │   ├── TopicDetailPage.tsx
│   │   │   ├── SongsPage.tsx
│   │   │   └── ArtistSongsPage.tsx
│   │   ├── AtlasInterativo.tsx
│   │   ├── GenealogiasBiblicas.tsx
│   │   ├── MapaInterativo.tsx
│   │   ├── PalestinaEmPerfil.tsx
│   │   ├── CalendarioAgricola.tsx
│   │   ├── LaboratorioMundoBiblico.tsx
│   │   ├── PainelExpositivo.tsx
│   │   ├── PainelApologetico.tsx
│   │   ├── PainelDevocional.tsx
│   │   └── PainelTematico.tsx
│   ├── components/     # Componentes reutilizáveis
│   │   ├── ui/         # shadcn/ui components
│   │   ├── panels/     # Painéis do Painel Exegético
│   │   │   ├── SearchWindow.tsx
│   │   │   ├── BrowseWindow.tsx
│   │   │   └── AnalysisWindow.tsx
│   │   ├── MainLayout.tsx
│   │   ├── LibraryLayout.tsx
│   │   ├── SideMenu.tsx
│   │   ├── BibleVersionSelectorV2.tsx
│   │   ├── ReferenceSelector.tsx
│   │   ├── TextSettingsDialog.tsx
│   │   ├── AnnotationEditor.tsx
│   │   ├── AnnotationDisplay.tsx
│   │   ├── VerseNavigationSidebar.tsx
│   │   ├── VersionSelectorSidebar.tsx
│   │   ├── GlobalAudioPlayer.tsx
│   │   └── ErrorBoundary.tsx
│   ├── stores/         # Zustand stores
│   │   └── uiStore.ts
│   ├── services/       # Serviços de API
│   │   └── sermonIndexApi.ts
│   ├── contexts/       # React contexts
│   │   ├── ThemeContext.tsx
│   │   └── AudioPlayerContext.tsx
│   ├── lib/
│   │   └── trpc.ts     # Cliente tRPC
│   ├── App.tsx         # Rotas e layout
│   ├── main.tsx        # Providers
│   └── index.css       # Estilos globais
```

### **Backend** (`server/`)
```
server/
├── routers.ts          # Procedimentos tRPC
├── db.ts               # Query helpers
├── auth.logout.test.ts # Testes de referência
└── _core/              # Framework (OAuth, contexto, etc.)
```

### **Database** (`drizzle/`)
```
drizzle/
├── schema.ts           # Schema do banco (tabelas, tipos)
└── migrations/         # Migrações SQL
```

---

## 🗄️ Banco de Dados

### **Tabelas Principais**

#### `bible_versions`
- Versões bíblicas disponíveis (ARA, ARC, NA28, WTT, etc.)
- Campos: `version_code`, `version_name`, `language_code`, `testament_id`

#### `bible_books`
- Livros da Bíblia
- Campos: `book_code`, `book_name`, `testament_id`, `book_order`, `chapter_count`

#### `bible_verses`
- Versículos completos
- Campos: `version_code`, `book_code`, `chapter`, `verse`, `text`

#### `user_highlights`
- Destaques de texto do usuário
- Campos: `user_id`, `version_code`, `book_code`, `chapter`, `start_verse`, `end_verse`, `color`

#### `user_annotations`
- Anotações do usuário
- Campos: `user_id`, `version_code`, `book_code`, `chapter`, `start_verse`, `end_verse`, `content`, `created_at`, `updated_at`

---

## 🎨 Design System

### **Paleta de Cores Treasure**

#### Light Mode:
- **Background**: `hsl(0 0% 100%)` - Branco puro
- **Foreground**: `hsl(222.2 84% 4.9%)` - Preto azulado
- **Primary**: `hsl(221.2 83.2% 53.3%)` - Azul vibrante
- **Accent**: `hsl(210 40% 96.1%)` - Azul muito claro
- **Muted**: `hsl(210 40% 96.1%)` - Cinza claro

#### Dark Mode:
- **Background**: `hsl(222.2 84% 4.9%)` - Preto azulado
- **Foreground**: `hsl(210 40% 98%)` - Branco quente
- **Primary**: `hsl(217.2 91.2% 59.8%)` - Azul claro
- **Accent**: `hsl(217.2 32.6% 17.5%)` - Azul escuro
- **Muted**: `hsl(217.2 32.6% 17.5%)` - Cinza escuro

#### Degradê Treasure:
- **Gradiente principal**: `from-blue-500 to-cyan-500` (#3b82f6 → #06b6d4)
- **Hover**: `from-blue-600 to-cyan-600` (#2563eb → #0891b2)

### **Tipografia**
- **Fontes serifadas**: Georgia, Merriweather, Crimson Text, Lora, Playfair Display
- **Tamanho padrão**: 16px
- **Line height**: 1.8
- **Espaçamento entre versículos**: 8px (padrão)

### **Componentes Customizados**
- **Botões**: Degradê Treasure para ações primárias
- **Dropdowns**: Borda com degradê Treasure
- **Ícones**: Cor azul-ciano (#3b82f6 → #06b6d4)
- **Títulos**: Texto com degradê Treasure (bg-clip-text)

---

## 🔧 Tecnologias Utilizadas

### **Frontend**
- **React 19** - Framework UI
- **Tailwind CSS 4** - Estilização
- **shadcn/ui** - Componentes UI
- **Wouter** - Roteamento
- **Zustand** - Gerenciamento de estado
- **TanStack Query** - Cache e sincronização
- **TipTap** - Editor rich-text
- **dnd-kit** - Drag and drop
- **Lucide React** - Ícones

### **Backend**
- **Express 4** - Servidor HTTP
- **tRPC 11** - Type-safe API
- **Drizzle ORM** - ORM TypeScript
- **MySQL/TiDB** - Banco de dados
- **Superjson** - Serialização avançada

### **Autenticação**
- **Manus OAuth** - Sistema de autenticação integrado
- **JWT** - Tokens de sessão

### **APIs Externas**
- **SermonIndex API** - Sermões, livros, músicas
- **Manus Forge API** - LLM, Storage, Notificações

---

## 📦 Dependências Principais

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "tailwindcss": "^4.0.0",
    "@trpc/client": "^11.0.0",
    "@trpc/server": "^11.0.0",
    "@trpc/react-query": "^11.0.0",
    "@tanstack/react-query": "^5.0.0",
    "express": "^4.18.0",
    "drizzle-orm": "^0.30.0",
    "zustand": "^4.5.0",
    "wouter": "^3.0.0",
    "@tiptap/react": "^2.0.0",
    "@dnd-kit/core": "^6.0.0",
    "lucide-react": "^0.300.0",
    "sonner": "^1.0.0"
  }
}
```

---

## 🚀 Como Executar

### **Desenvolvimento**
```bash
# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev

# Rodar testes
pnpm test

# Atualizar banco de dados
pnpm db:push
```

### **Produção**
```bash
# Build
pnpm build

# Iniciar servidor
pnpm start
```

---

## 📝 Próximas Funcionalidades (Backlog)

### **Fase 5: Recursos Avançados**
- [ ] Análise morfológica (grego e hebraico)
- [ ] Léxicos integrados (Strong's, BDAG, etc.)
- [ ] Diagramação sintática
- [ ] Estatísticas de palavras
- [ ] Linha do tempo bíblica
- [ ] Mapas interativos
- [ ] Referências cruzadas automáticas
- [ ] Comparação de traduções lado a lado

### **Fase 6: Recursos Sociais**
- [ ] Notas compartilhadas (públicas)
- [ ] Grupos de estudo
- [ ] Comentários em versículos
- [ ] Sistema de curtidas e favoritos
- [ ] Perfil de usuário

### **Fase 7: Recursos Premium**
- [ ] Exportação de estudos (PDF, DOCX)
- [ ] Sincronização multi-dispositivo
- [ ] Backup automático
- [ ] Temas personalizados
- [ ] Recursos offline

---

## 🐛 Bugs Conhecidos

### **Resolvidos**
- ✅ Overflow de texto invadindo dropboxes (16/12/2025)
- ✅ Abas do Analysis Window desaparecendo ao clicar (16/12/2025)
- ✅ Filtro de livros AT/NT incorreto (16/12/2025)
- ✅ Rolagem automática no modo rolagem vertical (16/12/2025)
- ✅ Modo múltiplas versões não funcionando (16/12/2025)
- ✅ Versões fake (KJV, NAS, BGT) persistidas no localStorage (16/12/2025)
- ✅ Marcações de palavras no modo rolagem vertical (16/12/2025)
- ✅ Versículo clicado aparecendo no meio em vez do topo (16/12/2025)

### **Pendentes**
- ⚠️ Erros TypeScript do pacote havarotjs (118 erros) - não afeta funcionalidade
- ⚠️ Banco de dados precisa ser migrado para MySQL/TiDB para produção

---

## 📊 Comparação com Versão Anterior

### **Versão Anterior (CHANGELOG_OLD.md - 26/12/2024)**

#### O que tinha:
- ✅ Backend conectado ao banco minimal (8.14 MB)
- ✅ Morfologia completa (33.352 palavras)
- ✅ Léxicos Strong's integrados
- ✅ Comentários bíblicos funcionais
- ✅ 2 livros (Gênesis + João)
- ✅ 3 versões (ARA, NA28, WTM)

#### O que NÃO tinha:
- ❌ Página "Leitura Bíblica" simplificada
- ❌ Módulo Biblioteca (SermonIndex)
- ❌ Sistema de pesquisa funcional
- ❌ Modo rolagem vertical
- ❌ Configurações de texto
- ❌ Sistema de anotações
- ❌ Design Treasure (degradê azul-ciano)
- ❌ Player de áudio global
- ❌ Menu lateral hamburger

---

### **Versão Atual (26/12/2025)**

#### O que foi adicionado:
1. ✅ **Página "Leitura Bíblica"** - Experiência simplificada de leitura
2. ✅ **Degradê Treasure** - Design elegante e consistente
3. ✅ **Sistema de anotações** - Destaques e notas pessoais
4. ✅ **Módulo Biblioteca** - Sermões, livros, músicas, pregadores
5. ✅ **Sistema de pesquisa** - Busca real com destaque de palavras
6. ✅ **Modo rolagem vertical** - Leitura contínua
7. ✅ **Configurações de texto** - Personalização completa
8. ✅ **Player de áudio global** - Reprodução de sermões e músicas
9. ✅ **Menu lateral** - Navegação intuitiva
10. ✅ **Versões expandidas** - Mais versões bíblicas (ARA, ARC, NA28, WTT)

#### O que foi mantido:
- ✅ **Painel Exegético** - Layout de 3 painéis intacto
- ✅ **Backend tRPC** - API type-safe
- ✅ **Banco de dados** - Estrutura relacional
- ✅ **Autenticação** - Manus OAuth
- ✅ **Tema dark/light** - Alternância de tema

#### O que foi melhorado:
1. 🔄 **Performance** - Queries otimizadas
2. 🔄 **UX** - Interface mais intuitiva
3. 🔄 **Responsividade** - Layout adaptável
4. 🔄 **Acessibilidade** - Melhor contraste e navegação
5. 🔄 **Consistência visual** - Design unificado com degradê Treasure
6. 🔄 **Organização** - Estrutura de pastas mais clara

---

### **Diferenças Principais**

| Aspecto | Versão Anterior (26/12/2024) | Versão Atual (26/12/2025) |
|---------|------------------------------|---------------------------|
| **Páginas** | 1 página (Painel Exegético) | 2 páginas (Exegético + Leitura) |
| **Design** | Sem identidade visual | Degradê Treasure (azul-ciano) |
| **Biblioteca** | Não existia | Completa (sermões, livros, músicas) |
| **Pesquisa** | Limitada | Avançada com destaque |
| **Anotações** | Não funcional | Completa com TipTap |
| **Configurações** | Básicas | Avançadas (fonte, tamanho, espaçamento) |
| **Rolagem** | Apenas paginação | Paginação + rolagem vertical |
| **Player** | Não existia | Player global de áudio |
| **Menu** | Apenas header | Header + menu lateral |
| **Versões** | 3 versões | 4+ versões (expansível) |

---

## 🔒 Backup e Segurança

### **Backup Atual**
- **Data**: 26 de Dezembro de 2025
- **Formato**: ZIP completo
- **Conteúdo**:
  - ✅ Código fonte completo (frontend + backend)
  - ✅ Banco de dados populado
  - ✅ Schema e migrações
  - ✅ Arquivos de configuração
  - ✅ Documentação (CHANGELOG.md + todo.md)
  - ✅ Assets e recursos estáticos

---

## 📚 Documentação

### **Arquivos de Documentação**
- `CHANGELOG.md` - Este arquivo (histórico completo)
- `CHANGELOG_OLD.md` - Versão anterior (26/12/2024)
- `todo.md` - Lista de tarefas e progresso
- `README.md` - Documentação técnica do template

---

## 👥 Créditos

- **Desenvolvimento**: Manus AI Agent
- **Arquitetura**: BibleWorks Team
- **Design**: Paleta Treasure
- **Dados Bíblicos**: Sociedades Bíblicas, Nestle-Aland, Westminster
- **API Externa**: SermonIndex (sermões, livros, músicas)

---

## 📄 Licença

Este projeto é proprietário e confidencial. Todos os direitos reservados.

---

## 📞 Suporte

Para dúvidas ou suporte, entre em contato através de:
- **Email**: support@treasure.app
- **Website**: https://treasure.app

---

**Última atualização**: 26 de Dezembro de 2025  
**Versão**: 2.0.0  
**Status**: ✅ Produção  
**Checkpoint**: Pendente (será criado após backup)
