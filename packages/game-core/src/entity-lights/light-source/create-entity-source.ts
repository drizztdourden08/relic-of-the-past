/* @layer bridge-wasm @kind logic */
import type { LightKind, ShadowCastingProject } from '../../shadow-casting-types';
import type { LightSource } from '../../shadow-casting/moving-lights/moving-lights.type';
import { wayOf } from '../entity-state';
import { readLightParts } from '../light-parts';
import { findSpot } from '../spot-finding';
import type { FoundSpot } from '../spot-finding';
import { bodiesOf } from './bodies-of';
import { createFigureNames } from './create-figure-names';
import { createFlashGuard } from './create-flash-guard';
import { entityKinds } from './entity-kinds';
import { FAINTEST, HOLD_MS, LONGEST_STEP_MS, MOST_GLOWS, NOBODY, NOT_YET } from './light-source.constants';
import type { Body, Burning, SourceFrame } from './light-source.type';
import { ownKindId } from './own-kind-id';
import { shineOf } from './shine-of';
import { stepShare } from './step-share';
import { turnTo } from './turn-to';
import { wantOf } from './want-of';

const createEntitySource = (): LightSource => {
  const burnings = new Map<string, Burning>();
  const guard = createFlashGuard(), nameFigures = createFigureNames();
  const known = { project: null as ShadowCastingProject | null, own: [] as LightKind[], kinds: new Map<string, LightKind>() };
  let lastTime = 0;

  const learn = (project: ShadowCastingProject): void => {
    if (known.project === project) return;
    const own = entityKinds(project);
    Object.assign(known, { project, own, kinds: new Map([...project.lights, ...own].map((kind) => [kind.id, kind])) });
  };

  const keepOn = (body: Body, source: SourceFrame, want: number, spot: FoundSpot): void => {
    const { key, light, slot, carrier, ground } = body;
    const { frame, time, kinds } = source, before = burnings.get(key) ?? NOT_YET;
    const way = turnTo(before.way, wayOf(light, frame.memory, slot), time - (before.lastSeen ?? time));
    const isSteady = light.isCarried === true || light.isSteady === true;
    const limit = isSteady ? 1 : guard.limit(kinds.get(ownKindId(light) ?? ''), key, time, frame.hasCalmFlashes);
    burnings.set(key, { light, spot, way, carrier, ground, share: before.share, want: want * limit, lastSeen: time });
  };

  const follow = (body: Body, source: SourceFrame): void => {
    const want = wantOf(body, source), burning = burnings.get(body.key);
    if (burning) Object.assign(burning, { carrier: body.carrier, want: want === 0 ? 0 : burning.want });
    const spot = want === 0 ? null : findSpot(source.frame.vram, body.parts, body.light.spot);
    if (spot) keepOn(body, source, want, spot);
  };

  const burnOn = (time: number): void => {
    const elapsed = Math.min(LONGEST_STEP_MS, Math.max(0, time - lastTime));
    lastTime = time;
    for (const [key, burning] of burnings) {
      if (burning.lastSeen + HOLD_MS < time) burning.want = 0;
      burning.share = stepShare(burning.share, burning.want, elapsed);
      if (burning.want > 0 || burning.share > FAINTEST) continue;
      burnings.delete(key);
      guard.forget(key);
    }
  };

  return {
    kinds: () => known.own,
    find: ({ core, project, time, night }) => {
      learn(project);
      const frame = core.isFresh ? readLightParts(core.mask.height) : null;
      if (!frame) return { lights: [], glows: [] };
      const source: SourceFrame = { core, entities: project.entities, kinds: known.kinds, frame, time, night };
      for (const burning of burnings.values()) burning.carrier = NOBODY;
      for (const body of nameFigures(bodiesOf(source), frame, time)) follow(body, source);
      burnOn(time);
      const shining = [...burnings].map(([key, burning]) => shineOf(key, burning, { entities: project.entities, isDark: core.room?.isDark === true }));
      return {
        lights: shining.flatMap(({ light }) => light ?? []),
        glows: shining.flatMap(({ glow }) => glow ?? []).sort((one, other) => other.strength - one.strength).slice(0, MOST_GLOWS),
      };
    },
  };
};

export { createEntitySource };
