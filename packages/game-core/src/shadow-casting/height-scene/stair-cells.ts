/* @layer bridge-wasm @kind logic */
import { STAIR_ATTRIBUTE } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import type { LevelCell, StairCells } from './height-scene.type';

const stairCells = ({ attributes }: AreaPixels, tiles: readonly LevelCell[]): StairCells => {
  const isStep = (cell: number): boolean => tiles[cell] === null && attributes[cell] === STAIR_ATTRIBUTE;
  const isRail = (cell: number): boolean => tiles[cell] !== 'cliff'
    && ((isStep(cell - 1) && tiles[cell + 1] === 'cliff') || (isStep(cell + 1) && tiles[cell - 1] === 'cliff'));
  const isStair = (cell: number): boolean => isStep(cell) || isRail(cell);
  return { isStair, isPost: (cell) => tiles[cell] === 'cliff' && (isStair(cell - 1) || isStair(cell + 1)) };
};

export { stairCells };
