/* @layer shared-game @kind logic */
import type { GroveBallValues } from '../blocks/grove-fields.type';
import type { GroveBallRules, GroveOpens } from '../grove.type';

const groveBallRulesOf = ({ way, opens, lose, speed, faster, after, every }: GroveBallValues): GroveBallRules | undefined => {
  if (way === 'original') return undefined;
  return { opens: opens as GroveOpens, balls: lose + 1, speed, speedUp: faster, choice: after === 'choose', prizeEvery: every };
};

export { groveBallRulesOf };
