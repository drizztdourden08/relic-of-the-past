/* @layer bridge-wasm @kind logic */
import { BESIDE, GROUND } from './leaf-land.constants';
import type { LeafPlace, SpotFinder } from './leaf-land.type';

const spotFinder = ({ width, height, solid, ground }: LeafPlace): SpotFinder => {
  const cellAt = (x: number, y: number): number => (x < 0 || y < 0 || x >= width || y >= height ? -1 : Math.floor(y) * width + Math.floor(x));
  const groundAt = (x: number, y: number): number => ground[cellAt(x, y)] ?? 0;
  const solidAt = (x: number, y: number): number => solid[cellAt(x, y)] ?? 0;
  return {
    cellAt,
    isOpen: (x, y) => (groundAt(x, y) === GROUND.open || groundAt(x, y) === GROUND.behind) && solidAt(x, y) === 0,
    isWet: (x, y) => groundAt(x, y) === GROUND.water,
    isEdge: (x, y) => solidAt(x, y) > 0 || groundAt(x, y) === GROUND.face,
    walls: (x, y) => BESIDE.filter(([across, down]) => solidAt(x + across, y + down) > 0).length,
  };
};

export { spotFinder };
