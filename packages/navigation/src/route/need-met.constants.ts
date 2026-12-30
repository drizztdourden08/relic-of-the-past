/* @layer bridge-wasm @kind constants */
import type { CheckId } from '@rotp/game-data';
import { valueAt } from '../atlas';
import { eventOpens } from './event-opens';
import { PUSHED_GRAVE } from './hidden-way.constants';
import type { NeedReader } from './need-met.type';
import { ALONE, DEED, GUESS, HANDS, ITEM, NEED_PREFIX, ORNAMENT, RABBIT } from './route.constants';
import type { Possessions } from './route.type';

const PREFIXED_NEEDS: Readonly<Record<string, NeedReader>> = {
  [NEED_PREFIX.event]: eventOpens,
  [NEED_PREFIX.bit]: (value, { areaBits, deeds }) => {
    const [area, mask] = value.split(':').map(Number);
    return deeds === true || (valueAt(areaBits, area ?? 0) & (mask ?? 0)) !== 0;
  },
  [NEED_PREFIX.came]: (place, { cameFrom }) => cameFrom === place,
  [NEED_PREFIX.done]: (id, { done }) => done.has(id as CheckId),
  [NEED_PREFIX.later]: (id, has) => has.done.has(id as CheckId) || (has.deeds === true && eventOpens(id, has)),
  [NEED_PREFIX.stage]: (value, { stage }) => stage >= Number(value),
  [NEED_PREFIX.before]: (value, { stage }) => stage < Number(value),
  [NEED_PREFIX.money]: (value, { rupees }) => rupees >= Number(value),
  [NEED_PREFIX.trick]: (id, { tricks }) => tricks?.has(id) === true,
};

const WORD_NEEDS: Readonly<Record<string, (has: Possessions) => boolean>> = {
  '': () => true,
  [HANDS]: () => true,
  [PUSHED_GRAVE]: () => true,
  [DEED]: ({ deeds }) => deeds === true,
  [GUESS]: ({ deeds }) => deeds === true,
  [ALONE]: ({ hasFollower }) => !hasFollower,
  [ORNAMENT]: ({ movesOrnament }) => movesOrnament === true,
  [RABBIT]: ({ items }) => !items.has(ITEM.pearl),
};

export { PREFIXED_NEEDS, WORD_NEEDS };
