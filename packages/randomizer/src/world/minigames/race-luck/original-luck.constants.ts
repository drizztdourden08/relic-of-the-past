/* @layer shared-game @kind constants */
import type { ListGameId, ListGameSettings } from '../settings/minigame-settings.type';

const NO_WIN = { way: 'chance', items: 0, percent: 0, places: [1, 1], latest: 1 } as const;

/** The odds of the original games as lists: the shares of their own prize tables, and how often the main prize comes. */
const ORIGINAL_LUCK: Readonly<Partial<Record<ListGameId, ListGameSettings>>> = {
  chest: {
    win: { ...NO_WIN, items: 1, percent: 12 },
    contents: { 'rupees-100': 1, 'rupees-50': 1, 'rupees-1': 1, heart: 1, 'arrows-1': 1, 'arrows-10': 1, 'bombs-1': 1 },
    chests: 2,
    seconds: 0,
  },
  kakariko: { win: NO_WIN, contents: { 'rupees-20': 5, 'rupees-1': 4, 'rupees-300': 7 }, chests: 1, seconds: 0 },
  'lost-woods': { win: NO_WIN, contents: { 'rupees-20': 5, 'rupees-1': 5, 'rupees-50': 6 }, chests: 1, seconds: 0 },
  digging: {
    win: { ...NO_WIN, way: 'sure', items: 1, places: [25, 60] },
    contents: { 'rupees-20': 1, 'rupees-5': 1, 'rupees-1': 1, magic: 1, nothing: 4 },
    chests: 0,
    seconds: 30,
  },
};

export { ORIGINAL_LUCK };
