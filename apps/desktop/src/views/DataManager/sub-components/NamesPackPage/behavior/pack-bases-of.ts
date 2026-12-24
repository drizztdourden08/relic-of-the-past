/* @layer renderer-components @kind logic */
import { languageFamily } from '@rotp/languages';
import type { LanguageSetSummary, PackLanguage } from '@rotp/languages';

const packBasesOf = ({ key, family }: PackLanguage, sets: LanguageSetSummary[]): string[] => {
  const own = sets.filter(({ id }) => id === key);
  const same = sets.filter(({ base }) => base === key);
  const related = family === undefined ? [] : sets.filter(({ base }) => languageFamily(base) === family);
  return [...new Set([...own, ...same, ...related].map(({ base }) => base))];
};

export { packBasesOf };
