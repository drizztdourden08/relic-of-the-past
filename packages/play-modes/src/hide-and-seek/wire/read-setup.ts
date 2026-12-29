/* @layer package @kind logic */
import type { HideGameSetup } from '../game/hide-game.type';
import { parseHideRules } from '../rules/parse-hide-rules';
import { isFields, isText } from './guards';
import { readNames } from './read-names';

const readSetup = (value: unknown): HideGameSetup | null => {
  if (!isFields(value) || !isText(value.seed)) return null;
  const parsed = parseHideRules(value.rules);
  const players = readNames(value.players);
  if (!parsed.ok || players === null) return null;
  return { rules: parsed.rules, players, seed: value.seed, ...(isText(value.firstHider) ? { firstHider: value.firstHider } : {}) };
};

export { readSetup };
