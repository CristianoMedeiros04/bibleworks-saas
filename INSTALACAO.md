# 📦 Instruções de Instalação - BibleWorks SaaS (Treasure)

## 🎯 Versão: f8c3b112

---

## 📋 PRÉ-REQUISITOS

Antes de instalar, certifique-se de ter instalado:

### 1. Node.js (versão 22.13.0 ou superior)
```bash
# Verificar versão instalada
node --version

# Se não tiver instalado, baixe em:
# https://nodejs.org/
```

### 2. pnpm (gerenciador de pacotes)
```bash
# Instalar pnpm globalmente
npm install -g pnpm

# Verificar instalação
pnpm --version
```

---

## 🚀 INSTALAÇÃO PASSO A PASSO

### Passo 1: Extrair o ZIP
```bash
# Extrair o arquivo ZIP
unzip bibleworks_saas_complete_f8c3b112.zip

# Entrar no diretório
cd bibleworks_saas
```

### Passo 2: Instalar Dependências
```bash
# Instalar todas as dependências do projeto
pnpm install

# Aguarde a instalação (pode levar 2-5 minutos)
```

### Passo 3: Verificar Banco de Dados
```bash
# Verificar se o banco de dados está presente
ls -lh bibleworks_v27_minimal.db

# Deve mostrar: 26.83 MB (28.135.424 bytes)
```

### Passo 4: Iniciar Servidor de Desenvolvimento
```bash
# Iniciar servidor
pnpm dev

# Aguarde a mensagem:
# "Server running on http://localhost:3000/"
```

### Passo 5: Acessar Aplicação
```
Abra o navegador e acesse:
http://localhost:3000
```

---

## 🔧 COMANDOS ÚTEIS

### Desenvolvimento
```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Rodar testes
pnpm test

# Verificar erros de TypeScript
pnpm type-check

# Limpar cache e reconstruir
pnpm clean
pnpm install
```

### Produção
```bash
# Build para produção
pnpm build

# Iniciar servidor de produção
pnpm start
```

### Banco de Dados
```bash
# Gerar migrations
pnpm db:generate

# Aplicar migrations
pnpm db:push

# Abrir Drizzle Studio (interface visual)
pnpm db:studio
```

---

## 📁 ESTRUTURA DO PROJETO

```
bibleworks_saas/
│
├── bibleworks_v27_minimal.db    # ⭐ Banco de dados SQLite (26.83 MB)
│
├── client/                      # Frontend React + TypeScript
│   ├── src/
│   │   ├── components/         # Componentes reutilizáveis
│   │   ├── pages/              # Páginas da aplicação
│   │   ├── stores/             # Zustand stores (estado global)
│   │   └── lib/                # Utilitários
│   └── public/                 # Arquivos estáticos
│
├── server/                      # Backend Node.js + tRPC
│   ├── bibleDb.ts              # Queries do banco bíblico
│   ├── apologeticDb.ts         # Queries de comentários
│   └── routers.ts              # Rotas tRPC
│
├── drizzle/                     # Schema do banco de dados
│   └── schema.ts
│
├── package.json                 # Dependências
├── vite.config.ts              # Configuração Vite
├── tsconfig.json               # Configuração TypeScript
│
├── CHANGELOG.md                 # Histórico de mudanças
├── README.md                    # Documentação
└── todo.md                      # Lista de tarefas
```

---

## 🌐 PORTAS UTILIZADAS

| Serviço | Porta | URL |
|---------|-------|-----|
| **Frontend** | 3000 | http://localhost:3000 |
| **Backend** | 3000 | http://localhost:3000/api |
| **Drizzle Studio** | 4983 | http://localhost:4983 |

---

## 🐛 SOLUÇÃO DE PROBLEMAS

### Problema 1: "Cannot find module 'react'"
**Solução:**
```bash
# Reinstalar dependências
rm -rf node_modules
pnpm install
```

### Problema 2: "Database locked"
**Solução:**
```bash
# Fechar todas as conexões ao banco
pkill -f bibleworks_v27_minimal.db

# Reiniciar servidor
pnpm dev
```

### Problema 3: "Port 3000 already in use"
**Solução:**
```bash
# Matar processo na porta 3000
lsof -ti:3000 | xargs kill -9

# Ou alterar porta no vite.config.ts:
# server: { port: 3001 }
```

### Problema 4: "TypeScript errors"
**Solução:**
```bash
# Limpar cache do TypeScript
rm -rf node_modules/.cache
pnpm type-check
```

### Problema 5: Textos bíblicos não aparecem
**Verificações:**
1. Banco de dados está presente? `ls -lh bibleworks_v27_minimal.db`
2. Banco tem 26.83 MB? (Se menor, está corrompido)
3. Servidor está rodando? Verifique console do terminal
4. Navegador está em http://localhost:3000? (não HTTPS)

---

## 📊 VALIDAÇÃO DA INSTALAÇÃO

### Teste 1: Verificar Banco de Dados
```bash
# Abrir banco SQLite
sqlite3 bibleworks_v27_minimal.db

# Rodar query de teste
sqlite> SELECT COUNT(*) FROM books;
# Deve retornar: 66

sqlite> SELECT COUNT(*) FROM verses;
# Deve retornar: 32127

sqlite> .quit
```

### Teste 2: Verificar Frontend
1. Acessar http://localhost:3000
2. Deve aparecer tela de login
3. Fazer login (OAuth Manus)
4. Deve aparecer Painel Exegético

### Teste 3: Verificar Navegação
1. Clicar em "Gênesis" no sidebar
2. Texto de Gênesis 1:1 deve aparecer
3. Clicar em "João" no sidebar
4. Texto de João 1:1 deve aparecer

### Teste 4: Verificar Painel Apologético
1. Acessar http://localhost:3000/painel-apologetico
2. Selecionar categoria "Negações da Fé"
3. Clicar em "Romanos 1:20"
4. Texto e comentário devem aparecer

---

## 🔐 VARIÁVEIS DE AMBIENTE

O projeto usa variáveis de ambiente pré-configuradas pelo Manus:

```env
# Banco de dados
DATABASE_URL=file:./bibleworks_v27_minimal.db

# Autenticação (OAuth Manus)
JWT_SECRET=<gerado automaticamente>
OAUTH_SERVER_URL=<configurado pelo Manus>
VITE_OAUTH_PORTAL_URL=<configurado pelo Manus>

# Aplicação
VITE_APP_TITLE=BibleWorks SaaS (Treasure)
VITE_APP_ID=<gerado automaticamente>
```

**Nota:** Não é necessário criar arquivo `.env` manualmente. As variáveis são injetadas automaticamente pelo Manus.

---

## 📚 DADOS DO BANCO

### Estatísticas:
- **Livros:** 66 (Gênesis até Apocalipse)
- **Capítulos:** 1.208
- **Versículos únicos:** 32.127
- **Textos totais:** 79.879
- **Versões bíblicas:** 3 (ARA, NA28, WTM)
- **Comentários apologéticos:** 83

### Versões Bíblicas:
1. **ARA (Almeida Revisada Atualizada):** 28.997 versículos (66 livros AT+NT)
2. **NA28 (Nestle-Aland 28ª edição):** 29.564 versículos (27 livros NT)
3. **WTM (Westminster Leningrad Morphology):** 21.318 versículos (39 livros AT)

---

## 🎓 RECURSOS ADICIONAIS

### Documentação:
- **CHANGELOG.md:** Histórico completo de mudanças
- **README.md:** Documentação do projeto
- **todo.md:** Lista de tarefas e melhorias futuras

### Scripts Python:
- **scripts/extract_complete_versions.py:** Extrai versões do v27_database.gz
- **scripts/convert_codes_to_portuguese.py:** Converte códigos para português

---

## 📞 SUPORTE

### Em caso de problemas:

1. **Verificar logs do servidor:**
   ```bash
   # Logs aparecem no terminal onde rodou `pnpm dev`
   ```

2. **Verificar console do navegador:**
   ```
   F12 → Console → Verificar erros
   ```

3. **Consultar documentação:**
   - CHANGELOG.md (mudanças recentes)
   - README.md (documentação completa)

4. **Recriar ambiente:**
   ```bash
   rm -rf node_modules
   pnpm install
   pnpm dev
   ```

---

## ✅ CHECKLIST DE INSTALAÇÃO

- [ ] Node.js 22.13.0+ instalado
- [ ] pnpm instalado globalmente
- [ ] ZIP extraído
- [ ] `pnpm install` executado com sucesso
- [ ] Banco de dados presente (26.83 MB)
- [ ] Servidor iniciado (`pnpm dev`)
- [ ] Aplicação acessível em http://localhost:3000
- [ ] Login OAuth funcionando
- [ ] Textos bíblicos aparecendo
- [ ] Navegação entre livros funcionando
- [ ] Painel Apologético funcionando

---

## 🚀 PRÓXIMOS PASSOS

Após instalação bem-sucedida:

1. **Explorar a aplicação:**
   - Navegar pelos 66 livros bíblicos
   - Testar modo comparação de versões
   - Explorar comentários apologéticos

2. **Personalizar:**
   - Ajustar configurações de texto
   - Configurar temas (claro/escuro)
   - Adicionar favoritos

3. **Desenvolver:**
   - Consultar todo.md para melhorias futuras
   - Implementar análise morfológica
   - Adicionar léxicos e dicionários

---

**Versão:** f8c3b112  
**Data:** 28 de Dezembro de 2024  
**Autor:** Manus AI Agent  
**Status:** ✅ Pronto para Uso

---

## 📄 LICENÇA

Este projeto é uma aplicação SaaS para estudo bíblico. Os textos bíblicos seguem as licenças de suas respectivas fontes.
