/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceRecord, AtlasSpots } from '@rotp/game-data/world-atlas';
import type { AtlasPlaces, AtlasSpot } from './atlas-moves.type';
import { SPOT_REACH, TILE } from './atlas-moves.constants';

const isGround = ({ rows, lower = [] }: AtlasPlaceRecord, floor: number, row: number, column: number): boolean =>
  ((floor === 0 ? rows : lower)[row]?.[column] ?? ' ') !== ' ';

const cellsAround = (places: AtlasPlaces, { room, x, y, floor }: AtlasSpot): AtlasSpots => {
  const place = `room:${room}`;
  const record = places[place];
  if (!record) return { place, cells: [] };
  const { span } = record;
  const [top, left] = [Math.round(y / TILE), Math.round(x / TILE)];
  const steps = Array.from({ length: 2 * SPOT_REACH + 1 }, (_none, at) => at - SPOT_REACH);
  const near = steps.flatMap((down) => steps.map((right) => [top + down, left + right] as const))
    .filter(([row, column]) => Math.abs(row - top) + Math.abs(column - left) <= SPOT_REACH && isGround(record, floor, row, column));
  return { place, cells: near.map(([row, column]) => (floor * span + row) * span + column) };
};

export { cellsAround };
