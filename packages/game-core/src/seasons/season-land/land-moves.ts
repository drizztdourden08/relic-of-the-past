/* @layer bridge-wasm @kind logic */
import type { SeasonLand } from './season-land.type';

const landMoves = ({ marks, leaves }: SeasonLand): Transferable[] => {
  const parts = leaves ? [leaves.solid, leaves.over, leaves.foot, leaves.ground, leaves.slope, leaves.leaves, leaves.petals] : [];
  return [marks, ...parts].map(({ buffer }) => buffer).filter((buffer) => buffer instanceof ArrayBuffer);
};

export { landMoves };
