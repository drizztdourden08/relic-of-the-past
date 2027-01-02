/* @layer bridge-wasm @kind logic */
import { createLayer } from '../../shadow-casting/gl-passes';
import type { Rect } from '../../shadow-casting/joined-land';
import { clearBox, runRule } from '../ground-bake';
import type { GroundBake, GroundPasses } from '../ground-bake';
import type { JoinedState } from './create-joined-bake.type';

const boxOf = ({ left, top, right, bottom }: Rect): [number, number, number, number] => [left, top, right - left, bottom - top];

const stage = (gl: WebGL2RenderingContext, now: JoinedState, bake: GroundBake): GroundBake => {
  const { width, height, layers } = bake;
  const targets = bake.isRoom ? { baked: layers.under } : (now.staging ??= { baked: createLayer(gl, width, height), under: createLayer(gl, width, height) });
  return { ...bake, layers: { ...layers, ...targets } };
};

const publish = (gl: WebGL2RenderingContext, source: GroundBake, target: GroundBake, { left, top, right, bottom }: Rect): void => {
  for (const key of ['baked', 'under'] as const) {
    if (source.layers[key] === target.layers[key]) continue;
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, source.layers[key].framebuffer);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, target.layers[key].framebuffer);
    gl.blitFramebuffer(left, top, right, bottom, left, top, right, bottom, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
};

const runJobs = ({ gl, passes }: { gl: WebGL2RenderingContext; passes: GroundPasses }, now: JoinedState, budget: number): void => {
  const { bake: shown, window, jobs } = now;
  if (!shown || !window || jobs.length === 0) return;
  const bake = now.isWhole ? stage(gl, now, shown) : shown;
  let left = budget;
  while (left > 0) {
    const job = jobs.shift();
    if (!job) return;
    const size = boxOf(job.box);
    if (job.rule) {
      runRule({ gl, passes, bake, home: [window.left, window.top] }, job.rule, size);
      left -= size[2] * size[3];
    } else clearBox(gl, bake, size);
    if (job.publish && bake !== shown) publish(gl, bake, shown, job.publish);
  }
};

export { runJobs };
