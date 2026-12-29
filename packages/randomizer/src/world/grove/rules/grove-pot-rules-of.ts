/* @layer shared-game @kind logic */
import type { GrovePotValues } from '../blocks/grove-fields.type';
import type { GroveOpens, GrovePotRules, GroveTrick } from '../grove.type';

const grovePotRulesOf = ({ way, opens, pots, moves, tricks, pays, every }: GrovePotValues): GrovePotRules | undefined => {
  if (way === 'original') return undefined;
  return {
    opens: opens as GroveOpens, pots, moves, tricks: tricks as readonly GroveTrick[], pays: pays === 'triple' ? 3 : 2, prizeEvery: every,
  };
};

export { grovePotRulesOf };
