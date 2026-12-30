/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { doorwayRow } from './doorway-row';
import { floorBefore } from './floor-before';
import { DARKEST_FLOOR, DOOR_OPENING, WAYS } from './room-scene.constants';
import type { ColorAt, GlassPixel } from './room-scene.type';

const doorPixels = ({ kind, x, y, faces }: RoomLight, colorAt: ColorAt): GlassPixel[] => {
  const [, down] = WAYS.get(faces) ?? [0, 0], { halfWidth, sure, from, to, brightest } = DOOR_OPENING;
  if (kind !== 'door' || down === 0) return [];
  const isDark = (across: number, at: number): boolean => Math.max(...colorAt(across, at)) < DARKEST_FLOOR;
  const isOpen = (across: number, at: number): boolean => {
    const away = Math.abs(across - x), side = Math.sign(across - x);
    return Array.from({ length: Math.max(1, away - sure + 1) }, (_, step) => across - side * step).every((nearer) => isDark(nearer, at));
  };
  const color = floorBefore(colorAt, { x, y, down });
  return Array.from({ length: to - from }, (_, row) => from + row).flatMap((out) => {
    const along = (out - from + 1) / (to - from), share = brightest * along * along * (3 - 2 * along);
    return Array.from({ length: halfWidth * 2 }, (_, column): GlassPixel => ({
      x: x - halfWidth + column, y: doorwayRow(y, down, out), share, color,
    })).filter((pixel) => isOpen(pixel.x, pixel.y));
  });
};

export { doorPixels };
