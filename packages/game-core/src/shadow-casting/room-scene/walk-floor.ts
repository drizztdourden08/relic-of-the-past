/* @layer bridge-wasm @kind logic */
import type { RoomLevels } from './room-scene.type';

const walkFloor = ({ tiles, isStanding, isRoof }: Pick<RoomLevels, 'tiles' | 'isStanding' | 'isRoof'>) => (cell: number): number | null => {
  const level = tiles[cell];
  return typeof level === 'number' && isStanding[cell] !== 1 && isRoof[cell] !== 1 ? level : null;
};

export { walkFloor };
