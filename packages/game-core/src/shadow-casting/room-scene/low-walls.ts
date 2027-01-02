/* @layer bridge-wasm @kind logic */
import { roomGroups } from './room-groups';
import { LOW_WALL, ROOM_TILES } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';

const isInside = (col: number, row: number): boolean => col >= 0 && row >= 0 && col < ROOM_TILES && row < ROOM_TILES;

const around = (cell: number, reach: number): number[] => {
  const col = cell % ROOM_TILES, row = Math.floor(cell / ROOM_TILES), cells: number[] = [];
  for (let y = row - reach; y <= row + reach; y += 1) for (let x = col - reach; x <= col + reach; x += 1) if (isInside(x, y)) cells.push(y * ROOM_TILES + x);
  return cells;
};

const isInBand = (cell: number): boolean => [cell % ROOM_TILES, Math.floor(cell / ROOM_TILES)].some((at) => LOW_WALL.bands.some(([from, to]) => at >= from && at <= to));

const lowWalls = (isWall: Uint8Array, floorAt: (cell: number) => number | null): number[] => {
  const isSolid = (cell: number): boolean => around(cell, 1).filter((at) => isWall[at] === 1).length === LOW_WALL.solid;
  const isThin = (cell: number): boolean => isWall[cell] === 1 && !around(cell, 1).some(isSolid);
  const isLevel = (cell: number): boolean => new Set(around(cell, LOW_WALL.look).flatMap((at) => (isWall[at] === 1 ? [] : floorAt(at) ?? []))).size === 1;
  const isOpenToward = (cell: number, step: number): boolean => {
    const first = [1, 2].map((away) => cell + step * away).find((at) => isWall[at] === 0);
    return first !== undefined && floorAt(first) !== null;
  };
  const isBetween = (cell: number): boolean => [1, ROOM_TILES].some((step) => isOpenToward(cell, step) && isOpenToward(cell, -step));
  const standsFree = (group: readonly number[]): boolean => !group.every(isInBand) && group.filter(isBetween).length >= group.length * LOW_WALL.between;
  return roomGroups((cell) => isThin(cell) && isLevel(cell)).filter((group) => group.length >= LOW_WALL.fewest && standsFree(group)).flat();
};

const standLowWalls = ({ isWall, isStanding }: Pick<RoomLevels, 'isWall' | 'isStanding'>, floorAt: (cell: number) => number | null): void => {
  for (const cell of lowWalls(isWall, floorAt)) {
    isWall[cell] = 0;
    isStanding[cell] = 1;
  }
};

export { standLowWalls };
