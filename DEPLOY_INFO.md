# Deploy BiblioWorks SaaS - Informações

## Status: ✅ Deploy Concluído com Sucesso

### URL de Acesso
**https://3000-imh23awrursmwxtga4kux-c925bcce.us2.manus.computer**

---

## Alterações Realizadas

### 1. Migração de MySQL para SQLite
- ✅ Removida dependência `mysql2` do package.json
- ✅ Convertido schema do Drizzle de MySQL para SQLite
- ✅ Atualizado `drizzle.config.ts` para usar dialeto SQLite
- ✅ Atualizado `server/db.ts` para usar better-sqlite3
- ✅ Configurado para usar exclusivamente o banco `bibleworks_v27_minimal.db`

### 2. Configuração de Variáveis de Ambiente
Criado arquivo `.env` com as seguintes configurações:

```env
# App Configuration
VITE_APP_ID=bibleworks-local
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
PORT=3000

# JWT Secret for session management
JWT_SECRET=bibleworks-secret-key-change-in-production-12345678

# OAuth Configuration
OAUTH_SERVER_URL=https://oauth.manus.im
OWNER_OPEN_ID=

# Database Configuration (using SQLite)
DATABASE_URL=./bibleworks_v27_minimal.db
```

### 3. Build e Deploy
- ✅ Build do frontend concluído com sucesso
- ✅ Build do backend concluído com sucesso
- ✅ Servidor rodando na porta 3000
- ✅ Aplicativo acessível e funcional

---

## Banco de Dados

**Arquivo:** `/home/ubuntu/bibleworks_saas/bibleworks_v27_minimal.db`

**Importante:** 
- Este é o ÚNICO banco de dados usado pelo projeto
- Todas as operações de banco de dados são feitas neste arquivo SQLite
- Não há mais dependências de MySQL/TiDB

---

## Como Executar

### Modo Desenvolvimento
```bash
cd /home/ubuntu/bibleworks_saas
pnpm run dev
```

### Modo Produção
```bash
cd /home/ubuntu/bibleworks_saas
pnpm run build
NODE_ENV=production node dist/index.js
```

---

## Observações

1. **OAuth**: Configurado para usar o servidor OAuth do Manus (https://oauth.manus.im)
2. **Porta**: Servidor rodando na porta 3000
3. **Banco de Dados**: SQLite (bibleworks_v27_minimal.db) - 28MB
4. **Assets**: Build gerado em `/home/ubuntu/bibleworks_saas/dist/`

---

## Funcionalidades Verificadas

✅ Interface carregando corretamente
✅ Painel Exegético funcional
✅ Leitura bíblica (Gênesis 1:1) exibindo corretamente
✅ Navegação entre seções funcionando
✅ Tema claro/escuro disponível
✅ Barra de pesquisa presente
✅ Menu lateral com todas as opções

---

Data do Deploy: 18 de Janeiro de 2026
