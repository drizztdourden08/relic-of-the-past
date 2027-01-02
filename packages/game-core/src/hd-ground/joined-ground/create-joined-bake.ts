/* @layer bridge-wasm @kind logic */
import { layersReady } from '../../fluid/place-tiles';
import { rectAround, rectHolds, rectMoved, rectShared, rectsWithout } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import type { GroundBake, GroundPasses } from '../ground-bake';
import type { JoinedBake, JoinedState } from './create-joined-bake.type';
import { dropBakes } from './drop-bakes';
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

  const drop = (keepsFirst: boolean): void => { dropBakes(gl, now, keepsFirst); };

  const isMoved = (bake: GroundBake, before: Rect, joined: JoinedGround): boolean => {
    const isUrgent = !rectHolds(before, joined.seen);
    if (now.ahead?.window !== joined.window) {
      if (now.jobs.length > 0) return false;
      now.other ??= openJoinedBake(gl, joined.window, bake.parts, bake.isRoom);
      now.ahead = { window: joined.window, steps: moveSteps({ gl, from: bake, to: now.other, before }, joined) };
    }
    for (const step of now.ahead.steps.splice(0, isUrgent ? STEPS_PER_PICTURE * 2 : STEPS_PER_PICTURE)) step();
    return now.ahead.steps.length === 0;
  };

  const moveTo = (bake: GroundBake, before: Rect, window: Rect): void => {
    if (!now.other) return;
    const whole = wholeOf(bake), kept = rectMoved(whole, before.left - window.left, before.top - window.top);
    Object.assign(now, { bake: now.other, other: bake, window, ahead: null });
    for (const part of rectsWithout(whole, kept)) now.jobs.push(...jobsOver(bake, part));
  };

  const place = (bake: GroundBake, joined: JoinedGround): void => {
    const isInitial = now.laid.size === 0, fresh = layParts({ gl, bake, laid: now.laid }, joined);
    now.laid = new Map(joined.parts.map(({ key, ground, version, home }) => [key, { ground, version, home }]));
    now.ahead = null;
    const patches = isInitial && fresh.length > 0 ? [fresh.reduce(rectAround)] : fresh;
    for (const part of patches) now.jobs.push(...jobsOver(bake, part));
  };

  const isOutgrown = ({ window, parts }: JoinedGround): boolean => parts.length > 0 && !(now.bake && fits(now.bake, now.window, window));

  const open = (joined: JoinedGround): void => {
    const { window, parts: [first], isRoom = false } = joined;
    if (!first || !isOutgrown(joined)) return;
    drop(false);
    now.bake = openJoinedBake(gl, window, first.ground.surface.parts, isRoom);
    now.window = window;
  };

  return {
    isOutgrown,
    now: () => (now.isWhole && now.bake && now.window ? { bake: now.bake, window: now.window } : null),
    drop: () => { drop(false); },
    rest: (keepsFirst) => {
      now.idle += 1;
      if (now.idle !== IDLE_PICTURES) return;
      drop(keepsFirst);
      if (keepsFirst) layersReady.delete('groundLaid');
    },
    follow: (joined) => {
      now.idle = 0;
      open(joined);
      if (joined.parts.length === 0 || !now.bake || !now.window) return null;
      if (joined.window !== now.window && isMoved(now.bake, now.window, joined)) moveTo(now.bake, now.window, joined.window);
      const { bake, window } = now, shown = { ...joined, window };
      if (now.jobs.length === 0 && !isAllLaid(now, shown)) place(bake, shown);
      bake.hasSand = joined.parts.some(({ ground }) => ground.surface.hasSand);
      runJobs({ gl, passes }, now, JOB_PIXELS_PER_PICTURE);
      if (!joined.isRoom) layersReady.set('groundLaid', () => now.isWhole && now.jobs.length === 0 && isAllLaid(now, shown));
      now.isWhole ||= now.jobs.length === 0;
      return now.isWhole ? { bake, window } : null;
    },
    dispose: () => {
      drop(false);
      layersReady.delete('groundLaid');
    },
  };
};

export { createJoinedBake };
