/* @layer shared-game @kind logic */
import type { GlossaryTerm, Token } from '../../types';
import { NUMBER_KEY, PLAYER_NAME_KEY } from '../../variables/builtin';

const stageEngineRefs = (tokens: Token[]): Token[] => tokens.map((token): Token => {
  if (token.t !== 'ref') return token;
  if (token.key === PLAYER_NAME_KEY) return { t: 'var', name: 'player-name' };
  return token.key === NUMBER_KEY ? { t: 'var', name: 'number' } : token;
});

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

export { measureGlossary, stageEngineRefs };
