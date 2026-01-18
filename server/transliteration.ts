/**
 * Módulo de transliteração para hebraico e grego bíblicos
 * Converte texto original para forma romanizada (latina)
 */

import { transliterate as hebrewTransliterate } from 'hebrew-transliteration';
import { transliterate as greekTransliterate } from 'greek-transliteration';
import { convertHebrewAsciiToAcademic, isHebrewAscii } from './hebrewAsciiConverter';

/**
 * Transliterar texto hebraico para forma romanizada
 * @param text Texto em hebraico
 * @returns Texto transliterado (ex: "בְּרֵאשִׁית" -> "bereshit")
 */
export function transliterateHebrew(text: string): string {
  if (!text || text.trim().length === 0) {
    return '';
  }
  
  try {
    // Verificar se é ASCII transliterado (do banco de dados)
    if (isHebrewAscii(text)) {
      // Converter ASCII para formato acadêmico legível
      return convertHebrewAsciiToAcademic(text);
    }
    
    // Se for hebraico real, usar biblioteca padrão
    return hebrewTransliterate(text);
  } catch (error) {
    console.error('Erro ao transliterar hebraico:', error);
    return text; // Retorna original em caso de erro
  }
}

/**
 * Transliterar texto grego para forma romanizada
 * @param text Texto em grego
 * @returns Texto transliterado segundo SBL (ex: "λόγος" -> "logos")
 */
export function transliterateGreek(text: string): string {
  if (!text || text.trim().length === 0) {
    return '';
  }
  
  try {
    // greek-transliteration segue diretrizes SBL (Society of Biblical Literature)
    return greekTransliterate(text);
  } catch (error) {
    console.error('Erro ao transliterar grego:', error);
    return text; // Retorna original em caso de erro
  }
}

/**
 * Transliterar texto baseado no idioma
 * @param text Texto original
 * @param language Código do idioma ('heb' para hebraico, 'grc' para grego)
 * @returns Texto transliterado
 */
export function transliterate(text: string, language: 'heb' | 'grc'): string {
  if (!text || text.trim().length === 0) {
    return '';
  }

  if (language === 'heb') {
    return transliterateHebrew(text);
  } else if (language === 'grc') {
    return transliterateGreek(text);
  }

  return text;
}
