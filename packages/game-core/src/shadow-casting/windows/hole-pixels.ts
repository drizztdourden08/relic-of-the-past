/* @layer bridge-wasm @kind logic */
import type { OutdoorDoor } from '@rotp/game-data';
import type { AreaPixels } from '../area-tiles';
import { CHANNEL_MASK, COLOR_SHIFTS, DARK_HOLE, FULL_CHANNEL, HOLE_BOX, WIDE_HOLE_BOX } from './windows.constants';
import type { PixelBox } from './windows.type';

const isHoleColor = (color: number, holes: readonly (readonly number[])[]): boolean => {
  const channels = COLOR_SHIFTS.map((shift) => (color >> shift) & CHANNEL_MASK);
  return Math.max(...channels) <= DARK_HOLE || holes.some((hole) => channels.every((channel, at) => channel === Math.round(((hole[at] ?? 0) * CHANNEL_MASK) / FULL_CHANNEL)));
};

const holePixels = ({ kind, left, top }: OutdoorDoor, { entries, palette, width, height }: AreaPixels): { box: PixelBox; isHole: Uint8Array } => {
  const holes = kind.holes ?? [], shape = holes.length > 0 ? WIDE_HOLE_BOX : HOLE_BOX;
  const box = { x: left + shape.x, y: top + shape.y, width: shape.width, height: shape.height };
  const known = Uint8Array.from(palette, (color) => (isHoleColor(color, holes) ? 1 : 0));
  const isHole = Uint8Array.from({ length: box.width * box.height }, (_, cell) => {
    const x = box.x + (cell % box.width), y = box.y + Math.floor(cell / box.width);
    const isInside = x >= 0 && y >= 0 && x < width && y < height;
    return isInside ? known[entries[y * width + x] ?? 0] ?? 0 : 0;
  });
  return { box, isHole };
};

export { holePixels };
