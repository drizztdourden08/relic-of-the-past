/* @layer bridge-wasm @kind logic */
import type { GridPos, ReachState } from '@rotp/game-core';
import { GRID, NEIGHBOUR_STEPS, STAND_RING } from './hand-play.constants';
import { isReached } from './is-reached';
import { nearestReached } from './nearest-reached';

const NO_PARENT = -1;

const tileOf = (index: number): GridPos => ({ row: Math.floor(index / GRID), col: index % GRID });

const trace = (parents: Int32Array, goal: number, start: number): GridPos[] => {
  const path: GridPos[] = [];
  for (let at = goal; at !== start; at = parents[at] ?? start) path.push(tileOf(at));
  path.push(tileOf(start));
  return path.reverse();
};

const search = (reachable: readonly ReachState[][], start: number, goal: number): Int32Array | null => {
  const parents = new Int32Array(GRID * GRID).fill(NO_PARENT);
  parents[start] = start;
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    const at = queue[head] ?? start;
    if (at === goal) return parents;
    const { row, col } = tileOf(at);
    for (const [rowStep, colStep] of NEIGHBOUR_STEPS) {
      const next = (row + rowStep) * GRID + col + colStep;
      if (!isReached(reachable, row + rowStep, col + colStep) || parents[next] !== NO_PARENT) continue;
      parents[next] = at;
      queue.push(next);
    }
  }
  return null;
};

const tilePath = (reachable: readonly ReachState[][], from: GridPos, to: GridPos): GridPos[] | null => {
  const start = nearestReached(reachable, from, STAND_RING);
  const goal = nearestReached(reachable, to, STAND_RING);
  if (!start || !goal) return null;
  const startIndex = start.row * GRID + start.col;
  const goalIndex = goal.row * GRID + goal.col;
  const parents = search(reachable, startIndex, goalIndex);
  return parents ? trace(parents, goalIndex, startIndex) : null;
};

export { tilePath };
