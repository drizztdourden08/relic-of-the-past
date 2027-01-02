/* @layer bridge-wasm @kind logic */
import { createStir } from '../../seasons/season-movers';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { windNow } from '../../wind-now';
import { createAsh } from '../ash-field';
import type { AshField } from '../ash-field';
import { createSnowCap } from '../snow-cap';
import { createDrifts } from '../snow-drifts';
import type { Drifts } from '../snow-drifts';
import { asBodies } from '../snow-field';
import type { Body, FieldStep } from '../snow-field';
import type { SnowLand } from '../snow-land';
import { createSink } from '../snow-sink';
import { DEPTH_GROWS, MOST_TICKS } from './live-snow.constants';
import type { FieldMoment } from './live-snow.type';

const bodiesBefore = (bodies: readonly Body[], ticks: number): readonly Body[] =>
  (ticks === 0 ? bodies : bodies.map((body) => ({ ...body, x: body.x - body.across * ticks, y: body.y - body.down * ticks, landed: 0 })));

const createCoverField = (land: SnowLand) => {
  const home = areaHome(land.area), stir = createStir(), sink = createSink(), cap = createSnowCap(), now: { sinks: readonly number[] } = { sinks: [] };
  const drifts: Drifts | null = land.cover === 'snow' ? createDrifts(land) : null, ash: AshField | null = land.cover === 'ash' ? createAsh(land) : null, moved = drifts ?? ash;

  const inArea = <Placed extends { x: number; y: number }>(placed: Placed): Placed => ({ ...placed, x: placed.x - home[0], y: placed.y - home[1] });

  const step = ({ casts, view, amount, fall, ticks, isWet }: FieldMoment): void => {
    const steps = Math.min(MOST_TICKS, ticks), { left, top } = view, { movers, blade, bangs } = stir({ casts, left, top, ticks });
    const bodies = asBodies(movers, home);
    const plain: Omit<FieldStep, 'bodies' | 'bangs'> = {
      isWet, blade: blade && inArea(blade), windAt: (x, y) => windNow.at(x + home[0], y + home[1]), view: { ...view, left: left - home[0], top: top - home[1] },
    };
    moved?.grow(land.cover === 'snow' ? Math.min(1, amount ** DEPTH_GROWS.power * DEPTH_GROWS.over) : amount);
    for (let before = steps - 1; before >= 0; before -= 1) moved?.step({ ...plain, bodies: bodiesBefore(bodies, before), bangs: before === 0 ? bangs.map(inArea) : [] });
    const shaken = drifts && cap.step({ bodies, fall, ticks });
    if (shaken) drifts.shake(shaken);
    now.sinks = drifts ? sink({ casts, bodies, top: top - home[1], depthAt: drifts.depthAt }).map((row) => row + home[1]) : [];
  };

  return {
    step,
    cover: land.cover,
    follow: (next: SnowLand) => moved?.follow(next),
    field: () => moved?.state.field ?? null,
    sinks: () => now.sinks,
    cap: cap.depth,
    loose: () => ({ powder: drifts?.state.powder ?? [], specks: ash?.state.specks ?? [] }),
  };
};

export { createCoverField };
