/* @layer bridge-wasm @kind logic */
import { evaluateRequirement } from '@rotp/game-data';
import { doorNeed } from './door-need';
import { doorOpens } from './door-opens';
import { PREFIXED_NEEDS } from './need-met.constants';
import { ALONE, DEED, GUESS, HANDS, ITEM_NEEDS, ORNAMENT } from './route.constants';
import type { Possessions } from './route.type';

const plainMet = (need: string, has: Possessions): boolean => {
  if (need === '' || need === HANDS) return true;
  if (need === DEED || need === GUESS) return has.deeds === true;
  if (need === ALONE) return !has.hasFollower;
  if (need === ORNAMENT) return has.movesOrnament === true;
  const asked = ITEM_NEEDS[need];
  return asked !== undefined && evaluateRequirement(asked, has.items, has.done);
};

const needPartMet = (need: string, has: Possessions): boolean => {
  const door = doorNeed(need);
  if (door) return doorOpens(door, has);
  const prefix = need.slice(0, need.indexOf(':') + 1);
  const read = PREFIXED_NEEDS[prefix];
  return read ? read(need.slice(prefix.length), has) : plainMet(need, has);
};

export { needPartMet };
