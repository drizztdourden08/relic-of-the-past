/* @layer bridge-wasm @kind logic */
import { colorOf } from '../../shadow-casting/renderer/color-of';
import type { SpriteGlow } from '../../shadow-casting/renderer';
import { EFFECTS, MOST } from './glow-lists.constants';

const seedOf = (id: string): number => {
  let sum = 0;
  for (const letter of id) sum = (sum * 31 + letter.charCodeAt(0)) % 997;
  return sum / 997;
};

const glowLists = (glows: readonly SpriteGlow[]): Record<'u_spot' | 'u_tone' | 'u_look', Float32Array> => {
  const spots = new Float32Array(MOST * 4), tones = new Float32Array(MOST * 4), looks = new Float32Array(MOST * 4);
  for (const [at, { id, x, y, radius, strength, color, carrier, effect }] of glows.slice(0, MOST).entries()) {
    spots.set([x, y, radius, strength], at * 4);
    tones.set([...colorOf(color, 1), 1], at * 4);
    looks.set([carrier, EFFECTS[effect], seedOf(id), 0], at * 4);
  }
  return { u_spot: spots, u_tone: tones, u_look: looks };
};

export { glowLists };
