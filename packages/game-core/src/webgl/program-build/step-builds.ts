/* @layer bridge-wasm @kind logic */
import { buildQueue } from './build-queue';
import { finishBuild } from './finish-build';
import { COMPLETION_STATUS, FEWEST_AT_ONCE, LEAST_CORES, MOST_AT_ONCE, PARALLEL_BUILD } from './program-build.constants';
import type { BuildJob } from './program-build.type';
import { startBuild } from './start-build';

const mostAtOnce = (): number => (navigator.hardwareConcurrency > LEAST_CORES ? MOST_AT_ONCE : FEWEST_AT_ONCE);

const isParallel = ({ gl }: BuildJob): boolean => gl.getExtension(PARALLEL_BUILD) !== null;

const isComplete = (job: BuildJob): boolean => !isParallel(job) || job.gl.isContextLost() || job.gl.getProgramParameter(job.program, COMPLETION_STATUS) === true;

const nextJob = (): BuildJob | null => {
  const { running, waiting } = buildQueue;
  const free = waiting.filter(({ frag, vert }) => !running.some((job) => job.frag === frag && job.vert === vert));
  const next = free.find(({ isLater }) => !isLater) ?? free.at(0) ?? null;
  buildQueue.waiting = waiting.filter((job) => job !== next);
  return next;
};

const stepBuilds = (): void => {
  if (!buildQueue.running.length && !buildQueue.waiting.length) return;
  const done = buildQueue.running.filter(isComplete);
  buildQueue.running = buildQueue.running.filter((job) => !done.includes(job));
  done.forEach(finishBuild);
  while (buildQueue.running.length < mostAtOnce()) {
    const job = nextJob();
    if (!job) return;
    buildQueue.running.push(startBuild(job));
    if (!isParallel(job)) return;
  }
};

export { stepBuilds };
