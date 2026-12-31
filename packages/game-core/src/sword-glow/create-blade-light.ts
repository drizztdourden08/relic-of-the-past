/* @layer bridge-wasm @kind logic */
import type { LightKind } from '../shadow-casting-types';
import { DARK_ROOM_REACH } from '../shadow-casting/moving-lights/moving-lights.constants';
import type { LightSource, MovingLight } from '../shadow-casting/moving-lights/moving-lights.type';
import { BLADE_KIND, LIGHT, RISE, SHINE_SHARE, SPOTS } from './create-blade-light.constants';
import type { BladeLook, Point, Tone } from './sword-glow.type';

const hexOf = (tone: Tone): string => `#${tone.map((value) => Math.round(value * 255).toString(16).padStart(2, '0')).join('')}`;

const mixed = ({ edge, shine }: BladeLook): Tone => {
  const [red = 0, green = 0, blue = 0] = edge.map((value, at) => value + ((shine[at] ?? 0) - value) * SHINE_SHARE);
  return [red, green, blue];
};

const kindOf = (id: string, tone: Tone, reach: number): LightKind => ({
  id, name: id, color: hexOf(tone), height: LIGHT.height, strength: LIGHT.strength, reach,
  flicker: { amount: 0.04, speed: 0.4 }, lean: 0, castsShadows: true,
});

const kindsOf = (tone: Tone): readonly LightKind[] => [kindOf(BLADE_KIND.usual, tone, LIGHT.reach), kindOf(BLADE_KIND.inTheDark, tone, DARK_ROOM_REACH)];

const between = (from: Point, to: Point, share: number): Point => [from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share];

const createBladeLight = (): LightSource => {
  let kinds: readonly LightKind[] = [];
  return {
    kinds: () => kinds,
    find: ({ blade: now, core }) => {
      if (now) kinds = kindsOf(mixed(now.look));
      const blade = now?.blade;
      if (!blade) return { lights: [], glows: [] };
      const kind = core.room?.isDark ? BLADE_KIND.inTheDark : BLADE_KIND.usual;
      const rise = now.isCalm ? RISE.calm : RISE.usual;
      const lights = SPOTS.map(({ id, along, share }): MovingLight => {
        const [x, y] = between(blade.hilt, blade.tip, along);
        return { id, kind, x, y, share: share * rise.share, lift: 0, way: null, carrier: blade.owner, isItself: false, isPlain: true, quickness: rise.quickness };
      });
      return { lights, glows: [] };
    },
  };
};

export { createBladeLight };
