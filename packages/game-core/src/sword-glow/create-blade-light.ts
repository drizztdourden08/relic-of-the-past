/* @layer bridge-wasm @kind logic */
import type { LightKind } from '../shadow-casting-types';
import type { LightSource, MovingLight } from '../shadow-casting/moving-lights/moving-lights.type';
import type { BladeLook, Point, Tone } from './sword-glow.type';

const BLADE_KIND = 'blade';
const SPOTS = [{ id: 'blade-tip', along: 0.85, share: 0.8 }, { id: 'blade-hilt', along: 0, share: 0.85 }] as const;
const LIGHT = { strength: 0.5, reach: 48, height: 12 } as const;
const RISE = { usual: { quickness: 5, share: 1 }, calm: { quickness: 1, share: 0.55 } } as const;
const SHINE_SHARE = 0.35;

const hexOf = (tone: Tone): string => `#${tone.map((value) => Math.round(value * 255).toString(16).padStart(2, '0')).join('')}`;

const mixed = ({ edge, shine }: BladeLook): Tone => {
  const [red = 0, green = 0, blue = 0] = edge.map((value, at) => value + ((shine[at] ?? 0) - value) * SHINE_SHARE);
  return [red, green, blue];
};

const kindOf = (tone: Tone): LightKind => ({
  id: BLADE_KIND, name: BLADE_KIND, color: hexOf(tone), ...LIGHT, flicker: { amount: 0.04, speed: 0.4 }, lean: 0, castsShadows: true,
});

const between = (from: Point, to: Point, share: number): Point => [from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share];

const createBladeLight = (): LightSource => {
  let kinds: readonly LightKind[] = [];
  return {
    kinds: () => kinds,
    find: ({ blade: now }) => {
      if (now) kinds = [kindOf(mixed(now.look))];
      const blade = now?.blade;
      if (!blade) return { lights: [], glows: [] };
      const rise = now.isCalm ? RISE.calm : RISE.usual;
      const lights = SPOTS.map(({ id, along, share }): MovingLight => {
        const [x, y] = between(blade.hilt, blade.tip, along);
        return { id, kind: BLADE_KIND, x, y, share: share * rise.share, lift: 0, way: null, carrier: blade.owner, isItself: false, isPlain: true, quickness: rise.quickness };
      });
      return { lights, glows: [] };
    },
  };
};

export { createBladeLight };
