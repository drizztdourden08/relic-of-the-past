/* @layer shared-game @kind logic */
import type { DialogueEntry, LanguageSet } from '../../types';
import type { NameDeclaration } from '../../variables/types';
import { rulesFor } from '../grammar/rules-for';
import { layerNames } from '../resolve/layer-names';
import type { ConversionPlan, NameMatch, SearchPhrase } from './convert.type';
import { onePerPlace } from './one-per-place';
import { outsideSplit } from './outside-split';
import { scanBreak } from './scan-break';
import type { NameSplit } from './scan-break.type';
import { scanText } from './scan-text';
import { searchPhrases } from './search-phrases';

const matchesOf = (entry: DialogueEntry, phrases: SearchPhrase[]): NameMatch[] => {
  const found: NameMatch[] = [];
  const splits: NameSplit[] = [];
  entry.tokens.forEach((token, tokenIndex) => {
    if (token.t === 'text') found.push(...scanText({ entryId: entry.id, tokenIndex }, token.v, phrases));
    const split = token.t === 'break' ? scanBreak(entry.id, entry.tokens, tokenIndex, phrases) : null;
    if (!split) return;
    splits.push(split);
    found.push(split.match);
  });
  return onePerPlace(found).filter((match) => splits.every((split) => outsideSplit(split, match)));
};

const planConversion = (set: LanguageSet, catalog: NameDeclaration[]): ConversionPlan => {
  const phrases = searchPhrases(layerNames({ catalog, set, packs: [] }), rulesFor(set.base));
  const matches = set.dialogue.flatMap((entry) => matchesOf(entry, phrases));
  const accept: Record<string, boolean> = {};
  for (const match of matches) accept[match.id] = match.confidence === 'sure';
  return { setId: set.id, matches, accept };
};

export { planConversion };
