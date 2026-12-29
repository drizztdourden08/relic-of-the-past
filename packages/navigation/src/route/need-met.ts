/* @layer bridge-wasm @kind logic */
import { evaluateRequirement, getCheck } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { doorOpens, isDoorNeed } from './door-need';
import { BIT_PREFIX, CAME_PREFIX, DEED, DONE_PREFIX, DOOR_PREFIX, EVENT_PREFIX, HANDS, ITEM_NEEDS, LATER_PREFIX } from './route.constants';
import type { Possessions } from './route.type';

const checkIn = (need: string, prefix: string): CheckId => need.slice(prefix.length) as CheckId;

const eventOpens = (id: CheckId, { items, done }: Possessions): boolean => {
  if (done.has(id)) return true;
  const { requirements } = getCheck(id);
  return requirements !== undefined && evaluateRequirement(requirements, items, done);
};

const bitIsSet = (need: string, { areaBits, deeds }: Possessions): boolean => {
  const [, area, mask] = need.split(':');
  return deeds === true || ((areaBits[Number(area)] ?? 0) & Number(mask)) !== 0;
};

const oneMet = (need: string, has: Possessions): boolean => {
  if (need === '' || need === HANDS) return true;
  if (need === DEED) return has.deeds === true;
  if (isDoorNeed(need)) return doorOpens(need, has);
  if (need.startsWith(EVENT_PREFIX)) return eventOpens(checkIn(need, EVENT_PREFIX), has);
  if (need.startsWith(BIT_PREFIX)) return bitIsSet(need, has);
  if (need.startsWith(CAME_PREFIX)) return has.cameFrom === need.slice(CAME_PREFIX.length);
  if (need.startsWith(DONE_PREFIX)) return has.done.has(checkIn(need, DONE_PREFIX));
  if (need.startsWith(LATER_PREFIX)) {
    const id = checkIn(need, LATER_PREFIX);
    return has.done.has(id) || (has.deeds === true && eventOpens(id, has));
  }
  const asked = ITEM_NEEDS[need];
  return asked !== undefined && evaluateRequirement(asked, has.items, has.done);
};

const needMet = (need: string, has: Possessions): boolean => need.split('+').every((part) => oneMet(part, has));

const rabbitMeets = (need: string, has: Possessions): boolean =>
  need.split('+').every((part) => part === '' || ([DOOR_PREFIX, CAME_PREFIX, BIT_PREFIX].some((prefix) => part.startsWith(prefix)) && oneMet(part, has)));

export { needMet, rabbitMeets };
