/* @layer shared-asset-extraction @kind logic */
import { kLanguages } from '../../../text/data/language-data';
import type { LanguageConfig } from '../../../text/data/language-data';

const textConfig = (id: string): LanguageConfig => {
  const config = kLanguages[id];
  if (!config) throw new Error(`The dialogue encoding "${id}" is missing from the language data`);
  return config;
};

export { textConfig };
