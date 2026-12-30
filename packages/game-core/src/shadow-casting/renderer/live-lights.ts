/* @layer bridge-wasm @kind logic */
import { lampDirection } from './lamp-direction';
import { lightAt } from './light-at';
import { CASTS_PER_BODY, FAINTEST_CAST, SHADOW_LIGHTS } from './renderer.constants';
import type { CastPair, FrameLight, LiveLights, PlacedLight, ReachedLight, ShadowQuality, ShownPlace } from './renderer.type';
import { placeLights } from './place-lights';
import { strongestLights } from './strongest-lights';

const brightest = ({ color }: PlacedLight): number => Math.max(...color);

const liveLights = (part: ShownPlace, moving: readonly FrameLight[], quality: ShadowQuality): LiveLights => {
  const placed = placeLights(part, moving);
  const totals = new Map<PlacedLight, number>();
  const wanted = part.place.casts.flatMap((cast) => {
    const reached = placed.filter(({ castsShadows, carrier }) => castsShadows && carrier !== cast.number)
      .map((light): ReachedLight => ({ light, weight: lightAt(part.scene, cast, light) * brightest(light) }))
      .filter(({ weight }) => weight > FAINTEST_CAST);
    for (const { light, weight } of reached) totals.set(light, Math.max(totals.get(light) ?? 0, weight));
    return strongestLights(reached, CASTS_PER_BODY[quality]).map((entry) => ({ ...entry, cast }));
  });
  const casting = strongestLights([...totals].map(([light, weight]) => ({ light, weight })), SHADOW_LIGHTS[quality]);
  const pairs = wanted.flatMap(({ cast, light, fade }): CastPair[] => {
    const channel = casting.findIndex((entry) => entry.light === light);
    const share = fade * (casting[channel]?.fade ?? 0);
    return share > 0 ? [{ cast, channel, light: { flat: lampDirection(cast, light), share } }] : [];
  });
  const lights = placed.filter((light) => !light.isFixed || casting.some((entry) => entry.light === light));
  return { lights, pairs, channels: lights.map((light) => casting.findIndex((entry) => entry.light === light)) };
};

export { liveLights };
