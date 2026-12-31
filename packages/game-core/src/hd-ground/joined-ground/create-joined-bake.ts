/* @layer bridge-wasm @kind logic */
import { rectMoved, rectShared, rectsWithout } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { clearBox, dropBake, runRule } from '../ground-bake';
import type { GroundBake, GroundPasses } from '../ground-bake';
import type { BakeJob, JoinedBake, JoinedState } from './create-joined-bake.type';
import { jobsOver } from './jobs-over';
import { JOB_PIXELS_PER_PICTURE } from './joined-ground.constants';
import { isAllLaid } from './is-all-laid';
import type { JoinedGround } from './joined-ground.type';
import { layParts } from './lay-parts';
import { moveLayers } from './move-layers';
import { openJoinedBake } from './open-joined-bake';

const boxOf = ({ left, top, right, bottom }: Rect): [number, number, number, number] => [left, top, right - left, bottom - top];

const createJoinedBake = (gl: WebGL2RenderingContext, passes: GroundPasses): JoinedBake => {
  const now: JoinedState = { bake: null, window: null, laid: new Map(), jobs: [], isWhole: false, spares: new Map() };

  const run = (budget: number): void => {
    const { bake, window } = now;
    let left = budget;
    while (bake && window && now.jobs.length > 0 && left > 0) {
      const { rule, box } = now.jobs.shift() as BakeJob, size = boxOf(box);
      if (rule) runRule({ gl, passes, bake, home: [window.left, window.top] }, rule, size);
      else clearBox(gl, bake, size);
      left -= rule ? size[2] * size[3] : 0;
    }
  };

  const drop = (): void => {
    if (now.bake) dropBake(gl, now.bake);
    for (const { framebuffer, texture } of now.spares.values()) {
      gl.deleteFramebuffer(framebuffer);
      gl.deleteTexture(texture);
    }
    now.spares.clear();
    Object.assign(now, { bake: null, window: null, laid: new Map(), jobs: [], isWhole: false });
  };

  const opened = ({ window, parts, isRoom = false }: JoinedGround): GroundBake | null => {
    const settings = parts[0]?.ground.surface.parts, { bake, window: before } = now, width = window.right - window.left, height = window.bottom - window.top;
    if (!settings) return null;
    const overlap = before && rectShared(before, window);
    if (bake && before && overlap && bake.width === width && bake.height === height) return bake;
    drop();
    now.bake = openJoinedBake(gl, window, settings, isRoom);
    return now.bake;
  };

  const place = (bake: GroundBake, { window, parts }: JoinedGround): void => {
    const whole: Rect = { left: 0, top: 0, right: bake.width, bottom: bake.height }, before = now.window, hasMoved = before !== null && before !== window;
    const [across, down] = before ? [window.left - before.left, window.top - before.top] : [0, 0];
    if (hasMoved) {
      run(Infinity);
      moveLayers({ gl, bake, spares: now.spares }, across, down);
    }
    now.window = window;
    const fresh = [...(before ? rectsWithout(whole, rectMoved(whole, -across, -down)) : [whole]), ...layParts({ gl, bake, laid: now.laid, hasMoved }, { window, parts })];
    now.laid = new Map(parts.map(({ key, ground, version }) => [key, { ground, version }]));
    if (fresh.includes(whole)) now.jobs = [...jobsOver(bake, whole)];
    else for (const part of fresh) now.jobs.push(...jobsOver(bake, part));
  };

  return {
    follow: (joined) => {
      const bake = opened(joined);
      if (!bake) return null;
      bake.hasSand = joined.parts.some(({ ground }) => ground.surface.hasSand);
      if (!isAllLaid(now, joined)) place(bake, joined);
      run(JOB_PIXELS_PER_PICTURE);
      now.isWhole ||= now.jobs.length === 0;
      return now.isWhole ? bake : null;
    },
    dispose: drop,
  };
};

export { createJoinedBake };
