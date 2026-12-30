/* @layer bridge-wasm @kind logic */
import type { LightKind } from '../../shadow-casting-types';
import { wayOf } from '../entity-state';
import { readLightParts } from '../light-parts';
import { findSpot } from '../spot-finding';
import { bodiesOf } from './bodies-of';
import { createFlashGuard } from './create-flash-guard';
import { FAINTEST, HOLD_MS, LONGEST_STEP_MS, MOST_GLOWS, MOST_LIGHTS } from './light-source.constants';
import type { Body, Burning, EntitySource, SourceFrame, SourceLights } from './light-source.type';
import { shineOf } from './shine-of';
import { stepShare } from './step-share';
import { wantOf } from './want-of';

const createEntitySource = (): EntitySource => {
  const burnings = new Map<string, Burning>();
  const guard = createFlashGuard();
  let lastTime = 0;

  const follow = (body: Body, source: SourceFrame, kinds: ReadonlyMap<string, LightKind>): void => {
    const { key, light, slot, carrier, ground, parts } = body;
    const known = burnings.get(key), { frame, time } = source;
    const want = wantOf(body, source);
    if (want === 0 && !known) return;
    const spot = want > 0 ? findSpot(frame.vram, parts, light.spot) : null;
    if (!spot) {
      if (known) known.want = known.lastSeen + HOLD_MS < time || want === 0 ? 0 : known.want;
      return;
    }
    const limit = guard.limit(kinds.get(light.kind ?? ''), key, time, frame.hasCalmFlashes);
    burnings.set(key, { light, spot, way: wayOf(light, frame.memory, slot), carrier, ground, share: known?.share ?? 0, want: want * limit, lastSeen: time });
  };

  const goOut = (time: number): void => {
    for (const [key, burning] of burnings) {
      if (burning.lastSeen + HOLD_MS < time) burning.want = 0;
      if (burning.want > 0 || burning.share > FAINTEST) continue;
      burnings.delete(key);
      guard.forget(key);
    }
  };

  const rest = (): void => {
    for (const key of burnings.keys()) guard.forget(key);
    burnings.clear();
  };

  return {
    rest,
    read: (core, project, time) => {
      const shining: SourceLights = { lights: [], glows: [] };
      const frame = core.isFresh ? readLightParts(core.mask.height) : null;
      if (!frame) return shining;
      const kinds = new Map(project.kinds.map((kind) => [kind.id, kind]));
      for (const body of bodiesOf({ core, project, frame, time })) follow(body, { core, project, frame, time }, kinds);
      const elapsed = Math.min(LONGEST_STEP_MS, Math.max(0, time - lastTime));
      lastTime = time;
      goOut(time);
      for (const [key, burning] of burnings) {
        burning.share = stepShare(burning.share, burning.want, elapsed);
        const { light, glow } = shineOf(key, burning, project);
        if (light && shining.lights.length < MOST_LIGHTS) shining.lights.push(light);
        if (glow && shining.glows.length < MOST_GLOWS) shining.glows.push(glow);
      }
      return shining;
    },
  };
};

export { createEntitySource };
