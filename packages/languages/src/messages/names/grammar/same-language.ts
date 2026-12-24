/* @layer shared-game @kind logic */
import { languageFamily } from './language-family';

const sameLanguage = (base: string, other: string): boolean => {
  const family = languageFamily(base);
  return base === other || (family !== null && family === languageFamily(other));
};

export { sameLanguage };
