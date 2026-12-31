/* @layer bridge-wasm @kind logic */
import type { Rect } from '../../shadow-casting/joined-land';
import { clearBox, runRule } from '../ground-bake';
import type { GroundPasses } from '../ground-bake';
import type { JoinedState } from './create-joined-bake.type';

const boxOf = ({ left, top, right, bottom }: Rect): [number, number, number, number] => [left, top, right - left, bottom - top];

const runJobs = ({ gl, passes }: { gl: WebGL2RenderingContext; passes: GroundPasses }, { bake, window, jobs }: JoinedState, budget: number): void => {
  let left = budget;
  while (bake && window && left > 0) {
    const job = jobs.shift();
    if (!job) return;
    const size = boxOf(job.box);
    if (job.rule) runRule({ gl, passes, bake, home: [window.left, window.top] }, job.rule, size);
    else clearBox(gl, bake, size);
    left -= job.rule ? size[2] * size[3] : 0;
  }
};

export { runJobs };
