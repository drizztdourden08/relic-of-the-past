/* @layer renderer-lib @kind logic */
import { MAP_SCREEN_CELLS } from '@rotp/game-data';
import { ROOMS_PER_ROW, SCREENS_PER_ROW } from './map-view.constants';
import type { CellPoint, MapFile } from './map-view.type';

const inGrid = (index: number, perRow: number): CellPoint => ({
  x: (index % perRow) * MAP_SCREEN_CELLS,
  y: (Math.floor(index / perRow) % perRow) * MAP_SCREEN_CELLS,
});

const roomCorner = (file: MapFile, id: number): CellPoint => {
  if (file.kind === 'outdoor') return inGrid(id, SCREENS_PER_ROW);
  const cell = file.kind === 'dungeon' ? file.map.rooms[id]?.cell : undefined;
  return cell ? { x: cell[0] * MAP_SCREEN_CELLS, y: cell[1] * MAP_SCREEN_CELLS } : inGrid(id, ROOMS_PER_ROW);
};

export { inGrid, roomCorner };
