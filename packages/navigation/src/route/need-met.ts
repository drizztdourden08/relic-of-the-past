/* @layer bridge-wasm @kind logic */
import { evaluateRequirement, getCheck } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { doorOpens, isDoorNeed } from './door-need';
import { ALONE, DEED, HANDS, ITEM_NEEDS, NEED_PREFIX, RABBIT_PREFIXES } from './route.constants';
import type { Possessions } from './route.type';

type NeedReader = (value: string, has: Possessions) => boolean;

const eventOpens = (id: CheckId, { items, done }: Possessions): boolean => {
  if (done.has(id)) return true;
  const { requirements } = getCheck(id);
  return requirements !== undefined && evaluateRequirement(requirements, items, done);
};

const bitIsSet: NeedReader = (value, { areaBits, deeds }) => {
  const [area, mask] = value.split(':');
  return deeds === true || ((areaBits[Number(area)] ?? 0) & Number(mask)) !== 0;
};

const PREFIXED: Readonly<Record<string, NeedReader>> = {
  [NEED_PREFIX.event]: (id, has) => eventOpens(id as CheckId, has),
  [NEED_PREFIX.bit]: bitIsSet,
  [NEED_PREFIX.came]: (place, { cameFrom }) => cameFrom === place,
  [NEED_PREFIX.done]: (id, { done }) => done.has(id as CheckId),
  [NEED_PREFIX.later]: (id, has) => has.done.has(id as CheckId) || (has.deeds === true && eventOpens(id as CheckId, has)),
  [NEED_PREFIX.stage]: (stage, has) => has.stage >= Number(stage),
  [NEED_PREFIX.before]: (stage, has) => has.stage < Number(stage),
  [NEED_PREFIX.money]: (price, { rupees }) => rupees >= Number(price),
};

const plainMet = (need: string, has: Possessions): boolean => {
  if (need === '' || need === HANDS) return true;
  if (need === DEED) return has.deeds === true;
  if (need === ALONE) return !has.hasFollower;
  const asked = ITEM_NEEDS[need];
  return asked !== undefined && evaluateRequirement(asked, has.items, has.done);
};

const oneMet = (need: string, has: Possessions): boolean => {
  if (isDoorNeed(need)) return doorOpens(need, has);
  const prefix = need.slice(0, need.indexOf(':') + 1);
  const read = PREFIXED[prefix];
  return read ? read(need.slice(prefix.length), has) : plainMet(need, has);
};

const needMet = (need: string, has: Possessions): boolean => need.split('+').every((part) => oneMet(part, has));

const rabbitMeets = (need: string, has: Possessions): boolean =>
  need.split('+').every((part) => part === '' || (RABBIT_PREFIXES.some((prefix) => part.startsWith(prefix)) && oneMet(part, has)));

export { needMet, rabbitMeets };
