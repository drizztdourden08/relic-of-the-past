/* @layer package @kind logic */
import type { OverRound } from '../round/round-state.type';
import type { HideRules } from '../rules/hide-rules.type';
import { FINDER_SCORES } from './finder-scores.constants';
import { HIDER_SCORES } from './hider-scores.constants';

const roundPoints = (over: OverRound, rules: HideRules): Record<string, number> => {
  const { since, seekers, hider, found, end } = over;
  const points: Record<string, number> = Object.fromEntries([hider, ...seekers].map((player) => [player, 0]));
  if (since === null) return points;
  const round = { ...over, since };
  found.forEach((finding, at) => {
    points[finding.player] = FINDER_SCORES[rules.points.finders]({ round, rules, finding, place: at + 1 });
  });
  if (end !== 'hider-left') points[hider] = HIDER_SCORES[rules.points.hider](round);
  return points;
};

export { roundPoints };
