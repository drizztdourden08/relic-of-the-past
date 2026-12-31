/* @layer bridge-wasm @kind logic */
import { areaTilesNow, placeSources } from '../../fluid/place-tiles';
import { readCoreLight } from '../../shadow-casting/core-frame';
import { SEEN_BESIDE, windowOver } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { rainGroundOf } from '../rain-ground/rain-ground-of';
import { standingInSteps } from '../woods/standing-in-steps';
import { BESIDE_WINDOW, GROW_MS, LIST_LENGTH, NO_PUDDLES, ROOM, ROOMS_PER_NUMBER } from './puddles.constants';
import type { JoinedPuddles, PuddleInputs, PuddlesShown, PuddleWork } from './puddles.type';
import { puddlesInSteps } from './puddles-in-steps';

const sizeIn = ({ vectors: { u_puddleRooms: [left = 0, top = 0, cols = 0, rows = 0] }, lists: { u_puddles: list } }: PuddleInputs, col: number, row: number): number => {
  if (col < left || row < top || col >= left + cols || row >= top + rows) return 0;
  const room = (row - top) * cols + col - left;
  return Math.floor((list[Math.floor(room / ROOMS_PER_NUMBER)] ?? 0) / 4 ** (room % ROOMS_PER_NUMBER)) % 4;
};

const joinedList = ({ left, top, right, bottom }: Rect, known: readonly PuddleInputs[]): PuddleInputs => {
  const firstCol = Math.floor(left / ROOM.x), firstRow = Math.floor(top / ROOM.y), cols = Math.ceil(right / ROOM.x) - firstCol, rows = Math.min(Math.ceil(bottom / ROOM.y) - firstRow, Math.floor(LIST_LENGTH * ROOMS_PER_NUMBER / cols));
  const list = new Float32Array(LIST_LENGTH);
  for (let room = 0; room < cols * rows; room += 1) {
    const size = Math.max(0, ...known.map((own) => sizeIn(own, firstCol + (room % cols), firstRow + Math.floor(room / cols)))), at = Math.floor(room / ROOMS_PER_NUMBER);
    if (size > 0) list[at] = (list[at] ?? 0) + size * 4 ** (room % ROOMS_PER_NUMBER);
  }
  return { vectors: { u_puddleRooms: [firstCol, firstRow, cols, rows] }, lists: { u_puddles: list } };
};

const createJoinedPuddles = (): JoinedPuddles => {
  const known = new Map<number, PuddleInputs>(), now: { work: PuddleWork | null; window: Rect | null; shown: PuddleInputs; since: number | null; isChanged: boolean } = { work: null, window: null, shown: NO_PUDDLES, since: null, isChanged: false };

  const begin = (all: readonly number[]): void => {
    const core = readCoreLight(), area = all.find((one) => !known.has(one)), tiles = core && area !== undefined ? areaTilesNow(core, area, false) : null;
    if (tiles && area !== undefined) now.work = { area, standing: standingInSteps(tiles, area), puddles: null, ground: rainGroundOf(tiles, area) };
  };

  const goOn = (work: PuddleWork): void => {
    if (work.standing) {
      const standing = work.standing();
      if (standing) Object.assign(work, { standing: null, puddles: puddlesInSteps({ standing, ground: work.ground }) });
      return;
    }
    const found = work.puddles?.();
    if (!found) return;
    known.set(work.area, found);
    Object.assign(now, { work: null, isChanged: true });
  };

  return {
    rest: () => {
      known.clear();
      Object.assign(now, { work: null, window: null, shown: NO_PUDDLES, since: null });
    },
    follow: (area: number, time: number): PuddlesShown => {
      const view = placeSources.view(), all = [area, ...placeSources.around(SEEN_BESIDE.near + BESIDE_WINDOW)];
      if (now.work) goOn(now.work);
      else begin(all);
      const window = view ? windowOver(view, 'near', now.window) : now.window;
      if (window && known.has(area) && (now.isChanged || window !== now.window)) {
        now.shown = joinedList(window, all.flatMap((one) => known.get(one) ?? []));
        now.since ??= time;
        now.isChanged = false;
      }
      now.window = window;
      for (const one of known.keys()) if (!all.includes(one)) known.delete(one);
      return { ...now.shown, grown: now.since === null ? 0 : Math.min(1, (time - now.since) / GROW_MS) };
    },
  };
};

export { createJoinedPuddles };
