/* @layer package @kind logic */
import type { Clue, HideRules } from '../rules/hide-rules.type';

const cluesAtStep = ({ picture }: Pick<HideRules, 'picture'>, step: number): Clue[] => (
  picture.clues.filter((clue) => clue.step <= step).map(({ clue }) => clue)
);

export { cluesAtStep };
