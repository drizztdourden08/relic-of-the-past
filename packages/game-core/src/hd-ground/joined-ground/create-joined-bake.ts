/* @layer bridge-wasm @kind logic */
import { rectHolds, rectMoved, rectShared, rectsWithout } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { dropBake } from '../ground-bake';
import type { GroundBake, GroundPasses } from '../ground-bake';
import type { JoinedBake, JoinedState } from './create-joined-bake.type';
import { isAllLaid } from './is-all-laid';
import { jobsOver } from './jobs-over';
import { IDLE_PICTURES, JOB_PIXELS_PER_PICTURE, STEPS_PER_PICTURE } from './joined-ground.constants';
import type { JoinedGround } from './joined-ground.type';
import { layParts } from './lay-parts';
import { moveSteps } from './move-steps';
import { openJoinedBake } from './open-joined-bake';
import { runJobs } from './run-jobs';

const wholeOf = ({ width, height }: GroundBake): Rect => ({ left: 0, top: 0, right: width, bottom: height });

const fits = ({ width, height }: GroundBake, before: Rect | null, window: Rect): boolean =>
  before !== null && rectShared(before, window) !== null && width === window.right - window.left && height === window.bottom - window.top;

const createJoinedBake = (gl: WebGL2RenderingContext, passes: GroundPasses): JoinedBake => {
  const now: JoinedState = { bake: null, window: null, laid: new Map(), jobs: [], isWhole: false, other: null, ahead: null, idle: 0 };

  const run = (budget: number): void => { runJobs({ gl, passes }, now, budget); };

  const drop = (): void => {
    for (const bake of [now.bake, now.other]) if (bake) dropBake(gl, bake);
    Object.assign(now, { bake: null, window: null, laid: new Map(), jobs: [], isWhole: false, other: null, ahead: null });
  };

  const isMoved = (bake: GroundBake, before: Rect, joined: JoinedGround): boolean => {
    const isUrgent = !rectHolds(before, joined.seen);
    if (now.ahead?.window !== joined.window) {
      if (now.jobs.length > 0 && !isUrgent) return false;
      run(Infinity);
      now.other ??= openJoinedBake(gl, joined.window, bake.parts, bake.isRoom);
      now.ahead = { window: joined.window, steps: moveSteps({ gl, from: bake, to: now.other, before }, joined) };
    }
    for (const step of now.ahead.steps.splice(0, isUrgent ? Infinity : STEPS_PER_PICTURE)) step();
    return now.ahead.steps.length === 0;
  };

  const moveTo = (bake: GroundBake, before: Rect, window: Rect): void => {
    if (!now.other) return;
    const whole = wholeOf(bake), kept = rectMoved(whole, before.left - window.left, before.top - window.top);
    Object.assign(now, { bake: now.other, other: bake, window, ahead: null });
    for (const part of rectsWithout(whole, kept)) now.jobs.push(...jobsOver(bake, part));
  };

  const place = (bake: GroundBake, joined: JoinedGround): void => {
    const fresh = layParts({ gl, bake, laid: now.laid }, joined);
    now.laid = new Map(joined.parts.map(({ key, ground, version }) => [key, { ground, version }]));
    now.ahead = null;
    for (const part of fresh) now.jobs.push(...jobsOver(bake, part));
  };

  const open = ({ window, parts, isRoom = false }: JoinedGround): void => {
    const [first] = parts;
    if (!first || (now.bake && fits(now.bake, now.window, window))) return;
    drop();
    now.bake = openJoinedBake(gl, window, first.ground.surface.parts, isRoom);
    now.window = window;
    now.jobs = [...jobsOver(now.bake, wholeOf(now.bake))];
  };

  const dropOther = (): void => {
    if (now.other) dropBake(gl, now.other);
    Object.assign(now, { other: null, ahead: null });
  };

  return {
    rest: (keepsFirst) => {
      now.idle += 1;
      if (now.idle !== IDLE_PICTURES) return;
      if (keepsFirst) dropOther();
      else drop();
    },
    follow: (joined) => {
      now.idle = 0;
      open(joined);
      if (joined.parts.length === 0 || !now.bake || !now.window) return null;
      if (joined.window !== now.window && isMoved(now.bake, now.window, joined)) moveTo(now.bake, now.window, joined.window);
      const { bake, window } = now, shown = { ...joined, window };
      if (!isAllLaid(now, shown)) place(bake, shown);
      bake.hasSand = joined.parts.some(({ ground }) => ground.surface.hasSand);
      run(JOB_PIXELS_PER_PICTURE);
      now.isWhole ||= now.jobs.length === 0;
      return now.isWhole ? { bake, window } : null;
    },
    dispose: drop,
  };
};

export { createJoinedBake };
