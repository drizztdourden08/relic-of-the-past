/* @layer shared-game @kind logic */
import { MIRE_LANDING } from './flying-places.constants';
import { reachesMire } from './reaches-mire';
import type { Flying } from './flying.type';

const withMire = (flying: Flying): Flying => {
  if (reachesMire(flying)) return flying;
  const { light } = flying;
  return { ...flying, light: { ...light, landings: [...light.landings, MIRE_LANDING].sort((one, other) => one - other) } };
};

export { withMire };
