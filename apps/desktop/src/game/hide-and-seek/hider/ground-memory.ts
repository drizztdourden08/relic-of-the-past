/* @layer bridge-wasm @kind logic */
import { GROUND_KEY } from '../hide-and-seek.constants';
import type { GoodGround } from './hider.type';

const groundMemory = {
  read: (round: string): GoodGround | null => {
    try {
      const kept = JSON.parse(localStorage.getItem(GROUND_KEY) ?? 'null') as { round: string; ground: GoodGround } | null;
      return kept?.round === round ? kept.ground : null;
    } catch {
      return null;
    }
  },
  keep: (round: string, ground: GoodGround): void => localStorage.setItem(GROUND_KEY, JSON.stringify({ round, ground })),
};

export { groundMemory };
