/* @layer bridge-wasm @kind logic */
import { GLASS_CHANNELS, ROOM_SIDE } from './room-scene.constants';
import type { GlassPixel } from './room-scene.type';

const roomGlass = (pixels: readonly GlassPixel[]): Uint8Array | null => {
  if (pixels.length === 0) return null;
  const glass = new Uint8Array(ROOM_SIDE * ROOM_SIDE * GLASS_CHANNELS);
  for (const { x, y, color, share } of pixels) {
    if (x < 0 || y < 0 || x >= ROOM_SIDE || y >= ROOM_SIDE) continue;
    glass.set([...color.map((channel) => Math.round(channel * share)), Math.round(share * 255)], (y * ROOM_SIDE + x) * GLASS_CHANNELS);
  }
  return glass;
};

export { roomGlass };
