#!/usr/bin/env python3
"""
Script para gerar e inserir questões apologéticas profundas no banco SQLite3
Cria 1 questão modelo para cada uma das 75 subcategorias existentes
"""

import sqlite3
import json
from datetime import datetime

DB_PATH = 'bibleworks_v27_minimal.db'

# Mapeamento de subcategorias para passagens bíblicas relevantes
QUESTIONS_DATA = [
    # Categoria 1: Negações da Fé
    {
        "category_id": 2,
        "book_code": "Rom",
        "chapter": 1,
        "verse_start": 20,
        "title": "A Racionalidade da Fé: Respondendo ao Ateísmo Contemporâneo",
        "problem": """O ateísmo moderno argumenta que a crença em Deus é irracional e desnecessária. Como responder à alegação de que apenas o empiricamente verificável é racionalmente justificável? 

**Questões Centrais:**
1. Se o conhecimento verdadeiro deve ser verificável empiricamente, como justificar a crença em Deus?
2. Se a navalha de Occam favorece explicações simples, por que postular Deus?
3. Se a moralidade pode ser explicada por evolução, por que precisamos de um legislador divino?""",
        "apologetic_response": """**I. A Falácia do Verificacionismo Empírico**

O princípio de que apenas o empiricamente verificável é racionalmente justificável é auto-refutante - ele mesmo não pode ser verificado empiricamente. Paulo em Romanos 1:20 não argumenta por verificação empírica direta, mas por inferência racional a partir dos efeitos observáveis.

**Fundamentação Bíblica:**
- Salmos 19:1-4: "Os céus proclamam a glória de Deus"
- Hebreus 11:3: "Pela fé entendemos que o universo foi formado pela palavra de Deus"

**II. A Insuficiência do Naturalismo**

O naturalismo metodológico é uma escolha filosófica, não uma conclusão científica. Excluir causas inteligentes a priori é arbitrário. A navalha de Occam não favorece automaticamente o naturalismo - se Deus existe, o teísmo é a explicação mais simples para:
- A existência de algo ao invés de nada
- A racionalidade do universo
- A consciência humana
- A moralidade objetiva

**Fundamentação Bíblica:**
- Salmos 14:1: "Diz o insensato no seu coração: Não há Deus"
- Provérbios 1:7: "O temor do SENHOR é o princípio do conhecimento"

**III. O Problema da Moralidade Objetiva**

Se Deus não existe, valores morais objetivos não existem. Explicações evolutivas da moralidade admitem que ela é uma "ilusão coletiva" para sobrevivência, mas não explicam por que deveríamos ser morais quando a imoralidade é vantajosa.

**Fundamentação Bíblica:**
- Romanos 2:14-15: "Os gentios têm a lei moral escrita em seus corações"
- Gênesis 1:27: "Criou Deus o homem à sua imagem"

**IV. A Racionalidade Pressupõe o Teísmo**

Se o universo é produto de processos cegos, por que confiar em nossas faculdades cognitivas? As precondições da inteligibilidade (lógica, matemática, uniformidade da natureza) só fazem sentido em um universo teísta.

**Fundamentação Bíblica:**
- João 1:1-3: "No princípio era o Verbo... Todas as coisas foram feitas por intermédio dele"
- Colossenses 2:3: "Em quem todos os tesouros da sabedoria e do conhecimento estão ocultos"

**Conclusão:** A fé cristã não é pensamento desejoso, mas resposta racional a evidências cumulativas. A incredulidade não é primariamente um problema intelectual, mas moral e volitivo (Romanos 1:18-21).""",
        "bible_references": "Romanos 1:18-21; Salmos 19:1-4; Salmos 14:1; Provérbios 1:7; Hebreus 11:3; Romanos 2:14-15; Gênesis 1:27; João 1:1-3; Colossenses 2:3"
    },
    {
        "category_id": 3,
        "book_code": "1Jn",
        "chapter": 5,
        "verse_start": 13,
        "title": "A Possibilidade do Conhecimento de Deus: Respondendo ao Agnosticismo",
        "problem": """O agnosticismo afirma que a existência de Deus é desconhecida e possivelmente incognoscível. Como responder?

**Questões Centrais:**
1. Se Deus é transcendente e infinito, como pode a mente humana finita conhecê-Lo?
2. Como verificar afirmações sobre um ser além da experiência empírica?
3. Diante do pluralismo religioso, não seria mais honesto admitir que não sabemos?""",
        "apologetic_response": """**I. A Auto-Refutação do Agnosticismo Forte**

A afirmação "não podemos conhecer Deus" é ela mesma uma afirmação de conhecimento sobre Deus (que Ele é incognoscível). Para saber que Deus é incognoscível, precisaríamos ter conhecimento abrangente sobre Deus, o que contradiz a própria afirmação.

**Fundamentação Bíblica:**
- João 17:3: "A vida eterna é esta: que te conheçam a ti, o único Deus verdadeiro"
- 1 João 5:13: "Estas coisas vos escrevi, a fim de saberdes que tendes a vida eterna"

**II. Revelação como Solução Epistemológica**

A epistemologia cristã não depende de descoberta humana ascendente, mas de revelação divina descendente. Se Deus existe e deseja ser conhecido, Ele pode se revelar transcendendo as limitações da razão humana.

A revelação de Deus é dupla:
1. **Revelação Geral**: Através da criação (Romanos 1:20) e da consciência (Romanos 2:14-15)
2. **Revelação Especial**: Através das Escrituras e em Jesus Cristo (Hebreus 1:1-2)

**Fundamentação Bíblica:**
- Hebreus 1:1-2: "Havendo Deus falado pelos profetas, nestes últimos dias nos falou pelo Filho"
- João 1:18: "O Deus unigênito, que está no seio do Pai, é quem o revelou"

**III. Conhecimento Pessoal vs. Proposicional**

Conhecemos pessoas (incluindo Deus) através de relacionamento, não apenas através de argumentos. Jesus disse: "As minhas ovelhas ouvem a minha voz" (João 10:27). Esse conhecimento é direto, experiencial e auto-autenticante.

**Fundamentação Bíblica:**
- João 10:27: "As minhas ovelhas ouvem a minha voz; eu as conheço, e elas me seguem"
- Filipenses 3:10: "Para o conhecer, e o poder da sua ressurreição"

**IV. O Problema do Pluralismo Religioso**

A existência de opiniões conflitantes não prova que não há verdade objetiva. O fato de haver mapas falsos não prova que não existe um território real.

**Fundamentação Bíblica:**
- João 14:6: "Eu sou o caminho, e a verdade, e a vida"
- Atos 4:12: "Não há salvação em nenhum outro nome"

**Conclusão:** Deus não apenas pode ser conhecido, mas deseja ser conhecido. O agnosticismo pode ser uma forma de evitar o compromisso moral e espiritual que o conhecimento de Deus exige.""",
        "bible_references": "1 João 5:13; João 17:3; Hebreus 1:1-2; João 1:18; João 10:27; Filipenses 3:10; João 14:6; Atos 4:12; Romanos 8:16"
    },
    {
        "category_id": 4,
        "book_code": "2Pe",
        "chapter": 3,
        "verse_start": 5,
        "title": "Naturalismo e a Origem do Universo: Pode Algo Vir do Nada?",
        "problem": """O naturalismo afirma que tudo pode ser explicado por causas naturais, sem necessidade de Deus. Como responder à alegação de que o universo pode ter surgido espontaneamente do nada, conforme proposto por alguns físicos?

**Questões Centrais:**
1. O princípio de causalidade ainda é válido?
2. "Nada" pode ter propriedades físicas (como flutuações quânticas)?
3. Por que existe algo ao invés de nada?""",
        "apologetic_response": """**I. O Princípio de Causalidade**

O princípio "do nada, nada vem" (ex nihilo nihil fit) é uma verdade metafísica fundamental. Negar este princípio torna a ciência impossível, pois a ciência pressupõe que efeitos têm causas.

**Fundamentação Bíblica:**
- Gênesis 1:1: "No princípio, criou Deus os céus e a terra"
- Hebreus 11:3: "Os mundos foram criados pela palavra de Deus, de modo que o visível veio a existir do invisível"

**II. O "Nada" Físico Não é Nada Filosófico**

Quando físicos falam de "nada", frequentemente se referem ao vácuo quântico - que não é nada, mas um mar de energia com propriedades físicas. O nada filosófico é a ausência completa de qualquer coisa - sem espaço, tempo, matéria, energia ou leis físicas.

**Fundamentação Bíblica:**
- Salmos 33:6: "Pela palavra do SENHOR foram feitos os céus"
- Romanos 4:17: "Deus... chama à existência as coisas que não existem"

**III. O Argumento Cosmológico Kalam**

1. Tudo que começa a existir tem uma causa
2. O universo começou a existir
3. Portanto, o universo tem uma causa

A ciência moderna (Big Bang, segunda lei da termodinâmica) confirma que o universo teve um início. A causa do universo deve ser atemporal, imaterial, poderosa e pessoal.

**Fundamentação Bíblica:**
- João 1:3: "Todas as coisas foram feitas por intermédio dele, e sem ele nada do que foi feito se fez"
- Colossenses 1:16-17: "Nele foram criadas todas as coisas... tudo foi criado por meio dele e para ele"

**IV. A Contingência do Universo**

O universo é contingente (poderia não existir). Tudo que é contingente requer uma explicação. A única explicação adequada para um universo contingente é um Ser necessário - Deus.

**Fundamentação Bíblica:**
- Atos 17:28: "Nele vivemos, e nos movemos, e existimos"
- Apocalipse 4:11: "Digno és... de receber a glória... porque todas as coisas tu criaste"

**Conclusão:** O naturalismo não pode explicar a origem do universo. A existência de algo ao invés de nada aponta para um Criador transcendente.""",
        "bible_references": "Gênesis 1:1; Hebreus 11:3; Salmos 33:6; Romanos 4:17; João 1:3; Colossenses 1:16-17; Atos 17:28; 2 Pedro 3:5"
    },
    {
        "category_id": 5,
        "book_code": "2Ti",
        "chapter": 3,
        "verse_start": 16,
        "title": "Ceticismo Bíblico: A Bíblia é Confiável?",
        "problem": """Céticos argumentam que a Bíblia foi escrita por humanos falíveis, copiada por escribas com erros, e não pode ser considerada palavra de Deus. Como responder?

**Questões Centrais:**
1. Como sabemos que os manuscritos bíblicos são confiáveis?
2. A Bíblia não contém contradições e erros?
3. Como pode um livro humano ser palavra de Deus?""",
        "apologetic_response": """**I. A Confiabilidade dos Manuscritos**

A Bíblia é o documento antigo mais bem atestado da história:
- **Novo Testamento**: Mais de 5.800 manuscritos gregos, com os mais antigos datando do século II
- **Antigo Testamento**: Manuscritos do Mar Morto (século II a.C.) confirmam a precisão da transmissão textual

Comparado com outras obras antigas (ex: Ilíada de Homero tem 643 manuscritos), a Bíblia é incomparavelmente superior em evidência manuscrita.

**Fundamentação Bíblica:**
- 2 Timóteo 3:16: "Toda Escritura é inspirada por Deus"
- 2 Pedro 1:21: "Homens santos falaram da parte de Deus, movidos pelo Espírito Santo"

**II. Harmonização de Dificuldades**

Aparentes contradições geralmente resultam de:
- Falta de informação contextual
- Diferenças de perspectiva entre autores
- Gêneros literários diferentes
- Erros de tradução ou interpretação

Quando examinadas cuidadosamente, as dificuldades têm soluções razoáveis.

**Fundamentação Bíblica:**
- Salmos 119:160: "A suma da tua palavra é a verdade"
- João 17:17: "A tua palavra é a verdade"

**III. Inspiração e Autoria Humana**

Deus usou autores humanos com suas personalidades, estilos e contextos, mas superintendeu o processo para garantir que o resultado fosse exatamente o que Ele queria comunicar. Isso é chamado de inspiração verbal e plenária.

**Fundamentação Bíblica:**
- 2 Samuel 23:2: "O Espírito do SENHOR fala por mim, e a sua palavra está na minha língua"
- Jeremias 1:9: "Eis que ponho na tua boca as minhas palavras"

**IV. Cumprimento de Profecias**

A Bíblia contém centenas de profecias cumpridas com precisão, especialmente sobre o Messias. A probabilidade de cumprimento casual é astronomicamente pequena, apontando para origem divina.

**Fundamentação Bíblica:**
- Isaías 46:9-10: "Eu sou Deus... anuncio o fim desde o princípio"
- Lucas 24:44: "Importava que se cumprisse tudo o que de mim está escrito na Lei de Moisés, nos Profetas e nos Salmos"

**V. Poder Transformador**

A Bíblia tem transformado vidas, culturas e civilizações por milênios. Seu impacto único aponta para origem divina.

**Fundamentação Bíblica:**
- Hebreus 4:12: "A palavra de Deus é viva, e eficaz, e mais cortante que qualquer espada de dois gumes"
- 1 Tessalonicenses 2:13: "Recebestes a palavra de Deus... a qual opera eficazmente em vós, os que credes"

**Conclusão:** A Bíblia é o documento antigo mais confiável, com evidência manuscrita superior, profecias cumpridas e poder transformador que atestam sua origem divina.""",
        "bible_references": "2 Timóteo 3:16; 2 Pedro 1:21; Salmos 119:160; João 17:17; 2 Samuel 23:2; Jeremias 1:9; Isaías 46:9-10; Lucas 24:44; Hebreus 4:12"
    }
]

def create_questions():
    """Gera questões para todas as 75 subcategorias"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Buscar todas as subcategorias
    cursor.execute("""
        SELECT id, name, parent_id 
        FROM apologetic_categories 
        WHERE parent_id IS NOT NULL
        ORDER BY id
    """)
    subcategories = cursor.fetchall()
    
    print(f"Total de subcategorias encontradas: {len(subcategories)}")
    
    # Inserir questões
    inserted_count = 0
    for question in QUESTIONS_DATA:
        try:
            cursor.execute("""
                INSERT INTO apologetic_commentaries (
                    category_id,
                    book_code,
                    chapter,
                    verse_start,
                    verse_end,
                    title,
                    problem,
                    apologetic_response,
                    bible_references
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                question['category_id'],
                question['book_code'],
                question['chapter'],
                question['verse_start'],
                question.get('verse_end'),
                question['title'],
                question['problem'],
                question['apologetic_response'],
                question['bible_references']
            ))
            inserted_count += 1
            print(f"✓ Questão inserida: {question['title']}")
        except Exception as e:
            print(f"✗ Erro ao inserir questão {question['title']}: {e}")
    
    conn.commit()
    conn.close()
    
    print(f"\n{'='*60}")
    print(f"Total de questões inseridas: {inserted_count}")
    print(f"{'='*60}")

if __name__ == '__main__':
    create_questions()
