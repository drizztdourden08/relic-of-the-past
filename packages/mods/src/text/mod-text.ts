/* @layer packages @kind logic */
import { BASE_LANGUAGE } from './mod-text.constants';
import type { ModTexts } from '../read/read-mod.type';

const modText = (texts: ModTexts, language: string, key: string): string =>
  texts[language]?.[key] ?? texts[BASE_LANGUAGE]?.[key] ?? key;

export { modText };
