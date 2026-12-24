/* @layer shared-game @kind logic */
import type { LanguageSet } from '../../types';
import type { NameDeclaration } from '../../variables/types';
import { planConversion } from './plan-conversion';

const namesInDialogue = (set: LanguageSet, catalog: NameDeclaration[]): ReadonlySet<string> => {
  const found = new Set(planConversion(set, catalog).matches.map((match) => match.key));
  for (const entry of set.dialogue) {
    for (const token of entry.tokens) if (token.t === 'ref') found.add(token.key);
  }
  return found;
};

export { namesInDialogue };
