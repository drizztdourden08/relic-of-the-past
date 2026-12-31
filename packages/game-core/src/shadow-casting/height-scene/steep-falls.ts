/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import { fallBetween } from './fall-between';
import { FALL_ATTRIBUTE, FALL_DROP } from './height-scene.constants';
import type { LevelCell } from './height-scene.type';

const steepFalls = (levels: readonly LevelCell[], area: AreaPixels): LevelCell[] => {
  const { cols, attributes } = area, isFall = fallBetween(area, (cell) => levels[cell] === 'cliff');
  const between = levels.map((level, cell) => (isFall(cell) ? 'cliff' : level));
  const isFoot = (cell: number): boolean => {
    const level = levels[cell], below = levels[cell + cols];
    return between[cell - cols] === 'cliff' && typeof level === 'number' && typeof below === 'number' && level - below > FALL_DROP;
  };
  return between.map((level, cell) => (attributes[cell] === FALL_ATTRIBUTE && isFoot(cell) ? 'cliff' : level));
};

export { steepFalls };
