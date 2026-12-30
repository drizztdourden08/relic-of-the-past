/* @layer bridge-wasm @kind logic */
import { colorOf } from './color-of';
import { GLOW_LIMIT } from './renderer.constants';
import type { SpriteGlow } from './renderer.type';

const glowLists = (glows: readonly SpriteGlow[]): Record<string, Float32Array> => {
  const places = new Float32Array(GLOW_LIMIT * 4), colors = new Float32Array(GLOW_LIMIT * 4);
  for (const [at, { x, y, radius, carrier, color, strength }] of glows.slice(0, GLOW_LIMIT).entries()) {
    places.set([x, y, radius, carrier], at * 4);
    colors.set([...colorOf(color, strength), 1], at * 4);
  }
  return { u_glowAt: places, u_glowColor: colors };
};

export { glowLists };
