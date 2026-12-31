/* @layer bridge-wasm @kind logic */
import { doorNeed } from './door-need';
import { doorOpens } from './door-opens';
import type { LegKey } from './leg-marks.type';
import { lockKind } from './lock-kind';
import { BIG_KEY, SMALL_KEY } from './route.constants';
import type { Possessions } from './route.type';

const keyFor = (need: string, has: Possessions): LegKey['kind'] | null => {
  const door = doorNeed(need);
  if (!door || has.openDoors.has(door.key) || !doorOpens(door, { ...has, deeds: false })) return null;
  const kind = lockKind(door, has);
  return kind === BIG_KEY || kind === SMALL_KEY ? kind : null;
};

const heldKey = (asked: readonly (readonly string[])[], has: Possessions): LegKey | null => {
  const kinds = asked.map((needs) => needs.map((need) => keyFor(need, has)).find((kind) => kind !== null) ?? null);
  const at = kinds.findIndex((kind) => kind !== null);
  const kind = kinds[at];
  return kind ? { at, kind } : null;
};

export { heldKey };
