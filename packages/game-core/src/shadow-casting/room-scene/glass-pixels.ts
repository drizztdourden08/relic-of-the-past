/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { colorOf } from '../renderer/color-of';
import { DIMMEST_GLASS, FULL_CHANNEL, GLASS_COLORS, GLASS_GAIN } from './room-scene.constants';
import type { ColorAt, GlassPixel } from './room-scene.type';

const brightened = (color: GlassPixel['color']): GlassPixel['color'] => {
  const gain = Math.min(GLASS_GAIN.most, GLASS_GAIN.goal / Math.max(DIMMEST_GLASS, ...color));
  return [color[0] * gain, color[1] * gain, color[2] * gain];
};

const bitsOf = (row: string): boolean[] => [...row].flatMap((digit) => [8, 4, 2, 1].map((bit) => (parseInt(digit, 16) & bit) > 0));

const glassPixels = ({ drawing: { glow, width, height }, left, top, isMirrored, isFlipped }: RoomLight, colorAt: ColorAt): GlassPixel[] =>
  glow.flatMap(({ color, strength, rows }) => rows.flatMap((row, down) => {
    const fixed = color.startsWith('#') ? colorOf(color, FULL_CHANNEL) : GLASS_COLORS.get(color);
    return bitsOf(row).flatMap((isOn, across): GlassPixel[] => {
      if (!isOn || across >= width) return [];
      const x = left + (isMirrored ? width - 1 - across : across), y = top + (isFlipped ? height - 1 - down : down);
      return [{ x, y, share: strength, color: fixed ?? brightened(colorAt(x, y)) }];
    });
  }));

export { glassPixels };
