/* @layer shared-game @kind logic */
import type { LanguageFamily } from './grammar.type';
import { FAMILY_OF_BASE } from './language-family.constants';

const languageFamily = (base: string): LanguageFamily | null => FAMILY_OF_BASE[base] ?? null;

export { languageFamily };
