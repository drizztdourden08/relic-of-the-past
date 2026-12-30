/* @layer bridge-wasm @kind logic */
import type { FrameLight, ReachedLight, ShadowPicks } from './frame-light.type';
import { lampDirection } from './lamp-direction';
import { placeLights } from './place-lights';
import { reachedLights } from './reached-lights';
import { CASTS_PER_BODY, SHADOW_FADE_MS, SHADOW_LIGHTS } from './renderer.constants';
import type { CastPair, LiveLights, ShadowQuality, ShownPlace } from './renderer.type';
import { strongestIds } from './strongest-ids';

const strongestOf = (reached: readonly ReachedLight[]): ReachedLight[] => {
  const best = new Map<string, ReachedLight>();
  for (const entry of reached) if (entry.weight > (best.get(entry.light.id)?.weight ?? 0)) best.set(entry.light.id, entry);
  return [...best.values()];
};

const liveLights = (part: ShownPlace, moving: readonly FrameLight[], { quality, picks, step }: { quality: ShadowQuality; picks: ShadowPicks; step: number }): LiveLights => {
  const placed = placeLights(part, moving);
  const bodies = part.place.casts.map((cast) => ({ cast, reached: reachedLights(part, cast, placed) }));
  picks.lights = strongestIds(strongestOf(bodies.flatMap(({ reached }) => reached)), SHADOW_LIGHTS[quality], (id) => picks.lights.has(id));
  const casting = [...picks.lights], fades = new Map<string, number>();
  const pairs = bodies.flatMap(({ cast, reached }): CastPair[] => {
    const wanted = strongestIds(reached, CASTS_PER_BODY[quality], (id) => (picks.pairs.get(`${cast.number}:${id}`) ?? 0) > 0);
    return reached.flatMap(({ light }): CastPair[] => {
      const key = `${cast.number}:${light.id}`, channel = casting.indexOf(light.id);
      const isWanted = wanted.has(light.id) && channel >= 0;
      const share = Math.min(1, Math.max(0, (picks.pairs.get(key) ?? 0) + (isWanted ? step : -step)));
      if (share === 0) return [];
      fades.set(key, share);
      return channel < 0 ? [] : [{ cast, channel, light: { flat: lampDirection(cast, light), share } }];
    });
  });
  picks.pairs = fades;
  const lights = placed.filter(({ isFixed, id }) => !isFixed || picks.lights.has(id));
  return { lights, pairs, channels: lights.map(({ id }) => casting.indexOf(id)) };
};

export { liveLights };
