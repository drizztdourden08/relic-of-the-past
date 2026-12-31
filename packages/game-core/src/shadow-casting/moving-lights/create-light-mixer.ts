/* @layer bridge-wasm @kind logic */
import type { LightKind } from '../../shadow-casting-types';
import { CALM, phaseOf, swayOf } from '../flame-sway';
import type { Sway } from '../flame-sway';
import { colorOf } from '../renderer';
import type { FrameLight } from '../renderer';
import { flickerOf } from './flicker-of';
import { LIGHT_SOURCES } from './light-sources';
import { lightWeight } from './light-weight';
import { LIGHT_FADE_MS, LONGEST_MIX_STEP_MS, MOVING_LIMIT, STAY_SHARE } from './moving-lights.constants';
import type { KeptLight, LightMixer, LightSourceFrame, MovingLight } from './moving-lights.type';

const swayNow = ({ id }: MovingLight, { isFire, flicker }: LightKind, { time, flame }: LightSourceFrame): Sway =>
  (isFire && flame.amount > 0 ? swayOf(phaseOf(id), flame) : { ...CALM, strength: flickerOf(id, flicker, time) });

const frameLight = ({ light, fade }: KeptLight, kind: LightKind, sway: Sway): FrameLight => ({
  id: light.id, x: light.x + sway.x, y: light.y + sway.y, height: kind.height + light.lift, reach: kind.reach * sway.reach,
  color: colorOf(kind.color, kind.strength * light.share * fade * sway.strength),
  way: light.way ?? [0, 0], lean: light.way ? kind.lean : 0, castsShadows: kind.castsShadows, carrier: light.carrier, isItself: light.isItself, isPlain: light.isPlain, isCovered: light.isCovered === true,
});

const fadeOf = ({ light, fade }: KeptLight, isWanted: boolean, step: number): number =>
  Math.min(1, Math.max(0, fade + (isWanted ? step * (light.quickness ?? 1) : -step)));

const createLightMixer = (makers = LIGHT_SOURCES): LightMixer => {
  const sources = makers.map((make) => make());
  const kept = new Map<string, KeptLight>();
  let lastTime = 0;

  const strongest = (found: readonly MovingLight[], kinds: ReadonlyMap<string, LightKind>, { core }: LightSourceFrame): Set<string> => {
    const weighed = found.flatMap((light) => {
      const kind = kinds.get(light.kind), weight = kind ? lightWeight(light, kind, core.mask) * (kept.has(light.id) ? STAY_SHARE : 1) : 0;
      return weight > 0 ? [{ id: light.id, weight }] : [];
    });
    return new Set(weighed.sort((one, other) => other.weight - one.weight).slice(0, MOVING_LIMIT).map(({ id }) => id));
  };

  return {
    clear: () => kept.clear(),
    mix: (frame) => {
      const { project, time } = frame;
      const kinds = new Map([...sources.flatMap((source) => source.kinds()), ...project.lights].map((kind) => [kind.id, kind]));
      const found = sources.map((source) => source.find(frame));
      const lights = found.flatMap((one) => one.lights), wanted = strongest(lights, kinds, frame);
      const step = Math.min(LONGEST_MIX_STEP_MS, Math.max(0, time - lastTime)) / LIGHT_FADE_MS;
      lastTime = time;
      for (const light of lights) if (wanted.has(light.id) || kept.has(light.id)) kept.set(light.id, { light, fade: kept.get(light.id)?.fade ?? 0 });
      for (const [id, entry] of kept) {
        entry.fade = fadeOf(entry, wanted.has(id), step);
        if (entry.fade === 0 && !wanted.has(id)) kept.delete(id);
      }
      return {
        lights: [...kept.values()].flatMap((entry) => {
          const kind = kinds.get(entry.light.kind);
          return kind && entry.fade > 0 ? [frameLight(entry, kind, swayNow(entry.light, kind, frame))] : [];
        }),
        glows: found.flatMap((one) => one.glows),
      };
    },
  };
};

export { createLightMixer };
