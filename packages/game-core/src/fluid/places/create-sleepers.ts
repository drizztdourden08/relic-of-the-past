/* @layer bridge-wasm @kind logic */
import type { SecondCore } from '../second-core';
import { MOST_PICTURE_BYTES } from './places.constants';
import type { Sleepers } from './create-sleepers.type';
import type { Sleeper, TrueCore } from './places.type';

const createSleepers = (core: TrueCore, seconds: readonly SecondCore[]): Sleepers => {
  const all: Sleeper[] = seconds.map((second) => ({ core: second, place: null, pixels: 0, frame: 0, usedAt: 0 }));
  const count = { uses: 0 };

  const at = (place: number): Sleeper | undefined => all.find((sleeper) => sleeper.place === place);
  const pick = (needed: readonly number[]): Sleeper | undefined => {
    const free = all.filter(({ place }) => place === null || !needed.includes(place));
    return free.sort((a, b) => Number(a.place !== null) - Number(b.place !== null) || a.usedAt - b.usedAt)[0];
  };
  const copy = (place: number, needed: readonly number[], frame: number): Sleeper | null => {
    const sleeper = at(place) ?? pick(needed);
    if (sleeper === undefined) return null;
    const pixels = sleeper.core.copyFrom(core.bytes(), core.call('WasmFluidMemoryEnd'), 2 * MOST_PICTURE_BYTES);
    count.uses += 1;
    return Object.assign(sleeper, { place, pixels, frame, usedAt: count.uses });
  };
  const release = (place: number): void => { const sleeper = at(place); if (sleeper) sleeper.place = null; };
  return { count: seconds.length, at, copy, release, free: (index) => { const sleeper = all[index]; if (sleeper) sleeper.place = null; } };
};

export { createSleepers };
