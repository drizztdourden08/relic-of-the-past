/* @layer bridge-wasm @kind logic */
import { FULL_CHANNEL, ROOM_SIDE } from './room-scene.constants';
import type { GlassPixel } from './room-scene.type';

const markFires = (glow: Uint8Array, fires: readonly GlassPixel[]): void => {
  for (const { x, y, color, share } of fires) {
    const brightness = (color[0] + color[1] + color[2]) / 3;
    if (x >= 0 && y >= 0 && x < ROOM_SIDE && y < ROOM_SIDE) glow[y * ROOM_SIDE + x] = Math.min(FULL_CHANNEL, Math.round(brightness * share));
  }
};

export { markFires };
