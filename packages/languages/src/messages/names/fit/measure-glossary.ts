/* @layer shared-game @kind logic */
import type { GlossaryTerm, Token } from '../../types';

const measureGlossary = (tokens: Token[], glossary: GlossaryTerm[]): GlossaryTerm[] => {
  const known = new Set(glossary.map((term) => term.key));
  const missing: GlossaryTerm[] = [];
  for (const token of tokens) {
    if (token.t !== 'ref' || known.has(token.key)) continue;
    known.add(token.key);
    missing.push({ key: token.key, value: '' });
  }
  return missing.length === 0 ? glossary : [...glossary, ...missing];
};

export { measureGlossary };
