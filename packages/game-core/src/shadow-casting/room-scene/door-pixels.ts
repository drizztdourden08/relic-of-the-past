/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { doorwayRow } from './doorway-row';
import { floorBefore } from './floor-before';
import { DARKEST_FLOOR, DOOR_OPENING, DOOR_ROWS, WAYS } from './room-scene.constants';
import type { ColorAt, GlassPixel } from './room-scene.type';

const doorPixels = ({ kind, x, y, faces }: RoomLight, colorAt: ColorAt): GlassPixel[] => {
  const [, down] = WAYS.get(faces) ?? [0, 0], { halfWidth, from, to, brightest } = DOOR_OPENING;
  if (kind !== 'door' || down === 0) return [];
  const color = floorBefore(colorAt, { x, y, down }), postColor = colorAt(x - halfWidth - 1, doorwayRow(y, down, DOOR_ROWS.post)).join();
  const isFloor = (across: number, at: number, out: number): boolean => {
    const there = colorAt(across, at);
    return Math.max(...there) < DARKEST_FLOOR || (out >= DOOR_ROWS.threshold && there.join() === postColor);
  };
  return Array.from({ length: to - from }, (_, row) => from + row).flatMap((out) => {
    const along = Math.min(1, (out - from + 1) / (DOOR_ROWS.threshold - from)), share = brightest * along * along * (3 - 2 * along), at = doorwayRow(y, down, out);
    const row = Array.from({ length: halfWidth * 2 }, (_, column) => x - halfWidth + column).filter((across) => isFloor(across, at, out));
    return out >= DOOR_ROWS.threshold && row.length < halfWidth * 2 * DOOR_ROWS.least ? [] : row.map((across): GlassPixel => ({ x: across, y: at, share, color }));
  });
};

export { doorPixels };
