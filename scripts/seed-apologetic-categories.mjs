#!/usr/bin/env node

/**
 * Script para popular categorias e subcategorias apologéticas
 * BibleWorks SaaS - Sistema de Comentários Apologéticos
 */

import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
// Schema será carregado dinamicamente

// Dados das categorias e subcategorias
const categoriesData = [
  {
    name: 'Negações da Fé',
    description: 'Questões relacionadas à negação da existência de Deus e da fé cristã',
    orderIndex: 1,
    subcategories: [
      { name: 'Ateísmo', description: 'Negação da existência de Deus', orderIndex: 1 },
      { name: 'Agnosticismo', description: 'Posição de que a existência de Deus é desconhecida ou incognoscível', orderIndex: 2 },
      { name: 'Naturalismo', description: 'Visão de que apenas causas naturais existem', orderIndex: 3 },
      { name: 'Ceticismo Bíblico', description: 'Dúvidas sobre a confiabilidade da Bíblia', orderIndex: 4 },
    ],
  },
  {
    name: 'Heresias',
    description: 'Desvios doutrinários dentro do cristianismo',
    orderIndex: 2,
    subcategories: [
      { name: 'Heresias Cristológicas', description: 'Desvios sobre a pessoa de Cristo', orderIndex: 1 },
      { name: 'Heresias Trinitárias', description: 'Desvios sobre a doutrina da Trindade', orderIndex: 2 },
      { name: 'Teologia da prosperidade', description: 'Ensino de que Deus garante riqueza material aos fiéis', orderIndex: 3 },
      { name: 'Hipergraça', description: 'Distorção da doutrina da graça', orderIndex: 4 },
      { name: 'Determinismo espiritual', description: 'Negação do livre-arbítrio humano', orderIndex: 5 },
      { name: 'Confissão positiva', description: 'Ensino de que palavras criam realidade espiritual', orderIndex: 6 },
      { name: 'Legalismo', description: 'Salvação ou santificação por obras', orderIndex: 7 },
      { name: 'Antinomianismo', description: 'Rejeição da lei moral', orderIndex: 8 },
      { name: 'Espiritualização', description: 'Interpretação excessivamente alegórica da Escritura', orderIndex: 9 },
      { name: 'Psicologização do pecado', description: 'Redução do pecado a questões psicológicas', orderIndex: 10 },
      { name: 'Manipulação escatológica', description: 'Uso indevido de profecias para controle', orderIndex: 11 },
    ],
  },
  {
    name: 'Pseudo-cristãs',
    description: 'Movimentos que se apresentam como cristãos mas negam doutrinas fundamentais',
    orderIndex: 3,
    subcategories: [
      { name: 'Testemunhas de Jeová', description: 'Movimento que nega a divindade de Cristo', orderIndex: 1 },
      { name: 'Mormonismo', description: 'Igreja de Jesus Cristo dos Santos dos Últimos Dias', orderIndex: 2 },
      { name: 'Unicismo', description: 'Negação da Trindade (modalismo)', orderIndex: 3 },
      { name: 'Espiritismo Kardecista', description: 'Doutrina da reencarnação e comunicação com mortos', orderIndex: 4 },
      { name: 'Adventismo', description: 'Questões sobre Ellen White e doutrinas distintivas', orderIndex: 5 },
      { name: 'Maçonaria', description: 'Sincretismo religioso e simbolismo esotérico', orderIndex: 6 },
      { name: 'Gnosticismos', description: 'Dualismo matéria-espírito e conhecimento secreto', orderIndex: 7 },
    ],
  },
  {
    name: 'Inter-Religioso',
    description: 'Diálogo e apologética com outras religiões',
    orderIndex: 4,
    subcategories: [
      { name: 'Cristianismo vs Judaísmo Rabínico', description: 'Jesus como Messias e cumprimento das profecias', orderIndex: 1 },
      { name: 'Cristianismo vs Islamismo', description: 'Divindade de Cristo, Trindade, e confiabilidade da Bíblia', orderIndex: 2 },
      { name: 'Cristianismo vs Hinduísmo (panteísmo)', description: 'Deus pessoal vs impessoal', orderIndex: 3 },
      { name: 'Cristianismo vs Budismo (não-teísmo)', description: 'Existência de Deus e salvação', orderIndex: 4 },
      { name: 'Cristianismo vs Afrobraliseiras', description: 'Sincretismo e culto aos orixás', orderIndex: 5 },
      { name: 'Cristianismo vs Taoismo', description: 'Conceito de Deus e caminho espiritual', orderIndex: 6 },
      { name: 'Cristianismo vs Confucionismo', description: 'Ética e transcendência', orderIndex: 7 },
      { name: 'Cristianismo vs Ocultismo', description: 'Práticas esotéricas e espiritualidade', orderIndex: 8 },
    ],
  },
  {
    name: 'Intra-Cristã (Tradições)',
    description: 'Diferenças entre tradições cristãs ortodoxas',
    orderIndex: 5,
    subcategories: [
      { name: 'Reformada', description: 'Teologia calvinista e soberania de Deus', orderIndex: 1 },
      { name: 'Luterana', description: 'Justificação pela fé e sacramentos', orderIndex: 2 },
      { name: 'Anglicana', description: 'Via média entre catolicismo e protestantismo', orderIndex: 3 },
      { name: 'Católica', description: 'Autoridade papal, tradição e sacramentos', orderIndex: 4 },
      { name: 'Ortodoxa', description: 'Teologia oriental e tradição apostólica', orderIndex: 5 },
      { name: 'Pentecostal', description: 'Dons espirituais e batismo no Espírito Santo', orderIndex: 6 },
      { name: 'Anabatista', description: 'Batismo de crentes e não-violência', orderIndex: 7 },
    ],
  },
  {
    name: 'Ciência e Fé',
    description: 'Relação entre ciência e fé cristã',
    orderIndex: 6,
    subcategories: [
      { name: 'Criação vs evolucionismo', description: 'Origens da vida e do universo', orderIndex: 1 },
      { name: 'Origem do universo', description: 'Big Bang e argumento cosmológico', orderIndex: 2 },
      { name: 'Ajuste fino', description: 'Constantes físicas e design inteligente', orderIndex: 3 },
      { name: 'Consciência', description: 'Mente, cérebro e alma', orderIndex: 4 },
      { name: 'Livre-arbítrio', description: 'Determinismo vs liberdade humana', orderIndex: 5 },
      { name: 'Milagres', description: 'Possibilidade de intervenção divina', orderIndex: 6 },
      { name: 'Ressurreição', description: 'Evidências históricas e científicas', orderIndex: 7 },
      { name: 'História da ciência', description: 'Contribuição cristã para a ciência', orderIndex: 8 },
      { name: 'Limites do método científico', description: 'O que a ciência pode e não pode explicar', orderIndex: 9 },
    ],
  },
  {
    name: 'História',
    description: 'Questões históricas sobre o cristianismo',
    orderIndex: 7,
    subcategories: [
      { name: 'Historicidade de Jesus', description: 'Evidências extra-bíblicas da existência de Jesus', orderIndex: 1 },
      { name: 'Confiabilidade dos Evangelhos', description: 'Transmissão textual e testemunho ocular', orderIndex: 2 },
      { name: 'Ressurreição', description: 'Evidências históricas da ressurreição de Cristo', orderIndex: 3 },
      { name: 'Fontes extra-bíblicas', description: 'Josefo, Tácito, Plínio e outros', orderIndex: 4 },
      { name: 'Martírio dos apóstolos', description: 'Testemunho histórico dos primeiros cristãos', orderIndex: 5 },
      { name: 'Formação do cânon', description: 'Como a Bíblia foi compilada', orderIndex: 6 },
    ],
  },
  {
    name: 'Filosofia',
    description: 'Questões filosóficas sobre Deus e a fé',
    orderIndex: 8,
    subcategories: [
      { name: 'Existência de Deus', description: 'Argumentos filosóficos para a existência de Deus', orderIndex: 1 },
      { name: 'Problema do mal', description: 'Teodiceia e sofrimento', orderIndex: 2 },
      { name: 'Argumentos cosmológicos', description: 'Causa primeira e contingência', orderIndex: 3 },
      { name: 'Argumentos morais', description: 'Fundamento objetivo da moralidade', orderIndex: 4 },
      { name: 'Argumentos ontológicos', description: 'Deus como ser necessário', orderIndex: 5 },
      { name: 'Sentido da vida', description: 'Propósito e significado existencial', orderIndex: 6 },
      { name: 'Verdade objetiva', description: 'Relativismo vs verdade absoluta', orderIndex: 7 },
    ],
  },
  {
    name: 'Cultura e Vida Pública',
    description: 'Cristianismo e questões culturais contemporâneas',
    orderIndex: 9,
    subcategories: [
      { name: 'Pós-modernidade', description: 'Relativismo e desconstrução', orderIndex: 1 },
      { name: 'Relativismo moral', description: 'Fundamento da ética cristã', orderIndex: 2 },
      { name: 'Identidade', description: 'Identidade em Cristo vs identidades culturais', orderIndex: 3 },
      { name: 'Sexualidade', description: 'Ética sexual cristã', orderIndex: 4 },
      { name: 'Corpo e gênero', description: 'Antropologia bíblica', orderIndex: 5 },
      { name: 'Poder e opressão', description: 'Justiça social e evangelho', orderIndex: 6 },
      { name: 'Narrativas culturais', description: 'Cosmovisão cristã vs secular', orderIndex: 7 },
      { name: 'Fé e Estado', description: 'Relação entre Igreja e Estado', orderIndex: 8 },
      { name: 'Laicidade', description: 'Secularismo e espaço público', orderIndex: 9 },
      { name: 'Justiça social', description: 'Evangelho e transformação social', orderIndex: 10 },
      { name: 'Autoridade', description: 'Submissão e autoridade bíblica', orderIndex: 11 },
      { name: 'Resistência civil', description: 'Quando desobedecer autoridades', orderIndex: 12 },
      { name: 'Idolatria política', description: 'Nacionalismo e messianismo político', orderIndex: 13 },
    ],
  },
];

async function main() {
  console.log('🚀 Iniciando população de categorias apologéticas...\n');

  // Conectar ao banco de dados
  const connection = await mysql.createConnection({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
  });

  const db = drizzle(connection, { schema, mode: 'default' });

  let totalCategories = 0;
  let totalSubcategories = 0;

  try {
    // Inserir categorias e subcategorias
    for (const categoryData of categoriesData) {
      console.log(`📁 Inserindo categoria: ${categoryData.name}`);

      // Inserir categoria
      const [categoryResult] = await connection.execute(
        'INSERT INTO apologetic_categories (name, description, order_index) VALUES (?, ?, ?)',
        [categoryData.name, categoryData.description, categoryData.orderIndex]
      );

      const categoryId = categoryResult.insertId;
      totalCategories++;

      // Inserir subcategorias
      for (const subcat of categoryData.subcategories) {
        await connection.execute(
          'INSERT INTO apologetic_subcategories (category_id, name, description, order_index) VALUES (?, ?, ?, ?)',
          [categoryId, subcat.name, subcat.description, subcat.orderIndex]
        );
        totalSubcategories++;
        console.log(`  ├─ ${subcat.name}`);
      }

      console.log('');
    }

    console.log('═'.repeat(60));
    console.log('📊 RELATÓRIO DE POPULAÇÃO');
    console.log('═'.repeat(60));
    console.log(`✅ Categorias inseridas: ${totalCategories}`);
    console.log(`✅ Subcategorias inseridas: ${totalSubcategories}`);
    console.log('═'.repeat(60));
    console.log('✅ População concluída com sucesso!\n');

    // Verificar contagens
    const [categories] = await connection.execute('SELECT COUNT(*) as count FROM apologetic_categories');
    const [subcategories] = await connection.execute('SELECT COUNT(*) as count FROM apologetic_subcategories');

    console.log('🔍 Verificação:');
    console.log(`   Categorias no banco: ${categories[0].count}`);
    console.log(`   Subcategorias no banco: ${subcategories[0].count}\n`);
  } catch (error) {
    console.error('❌ Erro ao popular categorias:', error);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

main();
