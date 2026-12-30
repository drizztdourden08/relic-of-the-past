/* @layer bridge-wasm @kind logic */
import { FLOOR_REACHES, FLOOR_ROW_REACH, ROOM_TILES } from './room-scene.constants';
import type { FloorColors, RoomFloor } from './room-scene.type';

const isOn = (at: number): boolean => at >= 0 && at < ROOM_TILES;

const colorsBeside = ({ isFloor, colorsOf }: RoomFloor, cell: number): FloorColors => {
  const col = cell % ROOM_TILES, row = Math.floor(cell / ROOM_TILES);
  const colorsAt = (cells: readonly number[]): Set<string> => new Set(cells.flatMap(colorsOf));
  const nextOf = (step: number): number[] => {
    for (let far = 1; far <= FLOOR_ROW_REACH && isOn(col + step * far); far += 1) if (isFloor[cell + step * far] === 1) return [cell + step * far];
    return [];
  };
  const around = (reach: number): number[] => {
    const steps = Array.from({ length: reach * 2 + 1 }, (_, at) => at - reach);
    return steps.flatMap((down) => steps.flatMap((across) =>
      (isOn(row + down) && isOn(col + across) && isFloor[cell + down * ROOM_TILES + across] === 1 ? [cell + down * ROOM_TILES + across] : [])));
  };
  const inRow = [...nextOf(-1), ...nextOf(1)], near = FLOOR_REACHES.map(around).find((cells) => cells.length > 0) ?? inRow;
  return { row: colorsAt(inRow.length > 0 ? inRow : near), near: colorsAt(near) };
};

export { colorsBeside };
