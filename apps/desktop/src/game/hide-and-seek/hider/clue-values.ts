/* @layer bridge-wasm @kind logic */
import { cluesAtStep } from '@rotp/play-modes';
import type { ClueValues, HideRules } from '@rotp/play-modes';
import { CLUE_READERS } from './clue-values.constants';
import type { ClueFacts } from './clue-values.type';

const clueValues = (rules: Pick<HideRules, 'picture'>, step: number, facts: ClueFacts): ClueValues => (
  cluesAtStep(rules, step).reduce<ClueValues>((values, clue) => ({ ...values, ...CLUE_READERS[clue](facts) }), {})
);

export { clueValues };
