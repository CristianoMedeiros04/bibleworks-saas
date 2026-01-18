# BibleWorks SaaS - Informações do Banco de Dados

## Visão Geral

O projeto utiliza **MySQL/TiDB** como banco de dados, gerenciado através do **Drizzle ORM**.

## Schema do Banco de Dados

O schema está definido em `drizzle/schema.ts` e contém as seguintes tabelas:

### 1. `users`
Tabela de usuários para autenticação OAuth.

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | INT | Chave primária auto-incrementada |
| openId | VARCHAR(64) | Identificador OAuth do Manus |
| name | TEXT | Nome do usuário |
| email | VARCHAR(320) | Email do usuário |
| loginMethod | VARCHAR(64) | Método de login |
| role | ENUM('user', 'admin') | Papel do usuário |
| createdAt | TIMESTAMP | Data de criação |
| updatedAt | TIMESTAMP | Data de atualização |
| lastSignedIn | TIMESTAMP | Último login |

### 2. `cross_references`
Referências cruzadas bíblicas (Treasury of Scripture Knowledge - 865,898 referências).

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | INT | Chave primária |
| fromBook | VARCHAR(64) | Livro de origem |
| fromChapter | INT | Capítulo de origem |
| fromVerse | INT | Versículo de origem |
| toBook | VARCHAR(64) | Livro de destino |
| toChapter | INT | Capítulo de destino |
| toVerseStart | INT | Versículo inicial de destino |
| toVerseEnd | INT | Versículo final de destino |
| votes | INT | Votos de relevância |

### 3. `critical_apparatus`
Aparato crítico textual (Metzger, NA28, UBS5, etc.).

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | INT | Chave primária |
| apparatusType | VARCHAR(50) | Tipo de aparato |
| book | VARCHAR(50) | Livro bíblico |
| chapter | INT | Capítulo |
| verse | INT | Versículo |
| verseEnd | INT | Versículo final (para ranges) |
| greekText | TEXT | Texto grego variante |
| rating | VARCHAR(10) | Classificação ({A}, {B}, {C}, etc.) |
| commentary | TEXT | Comentário HTML |
| refId | VARCHAR(50) | ID de referência original |
| createdAt | TIMESTAMP | Data de criação |

### 4. `apologetic_categories`
Categorias principais para comentários apologéticos (9 categorias).

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | INT | Chave primária |
| name | VARCHAR(100) | Nome da categoria |
| description | TEXT | Descrição |
| orderIndex | INT | Ordem de exibição |
| createdAt | TIMESTAMP | Data de criação |

### 5. `apologetic_subcategories`
Subcategorias dentro de cada categoria principal (60+ subcategorias).

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | INT | Chave primária |
| categoryId | INT | FK para categoria |
| name | VARCHAR(150) | Nome da subcategoria |
| description | TEXT | Descrição |
| orderIndex | INT | Ordem de exibição |
| createdAt | TIMESTAMP | Data de criação |

### 6. `apologetic_commentaries`
Comentários apologéticos com problema e resposta.

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | INT | Chave primária |
| subcategoryId | INT | FK para subcategoria |
| bookCode | VARCHAR(10) | Código do livro ("Gen", "Mat", etc.) |
| chapter | INT | Capítulo |
| verseStart | INT | Versículo inicial |
| verseEnd | INT | Versículo final |
| problem | MEDIUMTEXT | Problema/questão apologética |
| response | MEDIUMTEXT | Resposta apologética |
| tags | TEXT | Tags separadas por vírgula |
| createdAt | TIMESTAMP | Data de criação |
| updatedAt | TIMESTAMP | Data de atualização |

## Comandos Úteis

```bash
# Aplicar schema ao banco de dados
pnpm db:push

# Gerar migrações
pnpm db:generate

# Executar migrações
pnpm db:migrate

# Abrir Drizzle Studio (interface visual)
pnpm db:studio
```

## Conexão com o Banco

A conexão é configurada através da variável de ambiente `DATABASE_URL` no formato:

```
mysql://user:password@host:port/database?ssl={"rejectUnauthorized":true}
```

**IMPORTANTE**: Sempre habilite SSL para conexões de produção.

## Banco de Dados Local (SQLite)

O projeto também inclui um banco SQLite local (`bibleworks_v27_minimal.db`) que contém:
- Textos bíblicos em múltiplas versões
- Léxicos (Strong's Hebraico e Grego)
- Dados morfológicos
- Comentários (Barnes, Clarke)
- Outlines de livros

Este banco é usado para funcionalidades offline e consultas rápidas.

## Backup e Restauração

Para fazer backup dos dados do banco MySQL/TiDB:
1. Acesse o painel de administração do Manus
2. Vá em Settings > Database
3. Use as credenciais de conexão para fazer backup via mysqldump

```bash
mysqldump -h HOST -u USER -p DATABASE > backup.sql
```

Para restaurar:
```bash
mysql -h HOST -u USER -p DATABASE < backup.sql
```
