/* @layer shared-storage @kind logic */
import { languageFamily } from '../../messages/names';
import type { PackLanguage } from '../names-pack.type';
import { LANGUAGE_NAMES } from './language-names.constants';

const languageOfCode = (code: string, label: string = LANGUAGE_NAMES.get(code) ?? code): PackLanguage => {
  const family = languageFamily(code);
  return { key: code, label, ...(family === null ? {} : { family }) };
};

export { languageOfCode };
