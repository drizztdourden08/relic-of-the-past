/* @layer renderer-components @kind logic */
import { BELIEVABLE_MS, MOST_OPEN_QUERIES, NS_PER_MS, TIME_ELAPSED, TIMER_EXTENSION } from './performance-gpu.constants';
import type { GpuShare, GpuTime, GpuTimer } from './performance-gpu.type';

const timers = new WeakMap<HTMLCanvasElement, GpuTimer | null>(), times = new Map<string, GpuTime>();

const openTimer = (canvas: HTMLCanvasElement): GpuTimer | null => {
  const known = timers.get(canvas);
  if (known !== undefined) return known;
  const gl = canvas.getContext('webgl2'), timer = gl?.getExtension(TIMER_EXTENSION) ? { gl, current: null, asked: [], spare: [] } : null;
  timers.set(canvas, timer);
  return timer;
};

const note = (name: string, ms: number): void => {
  const time = times.get(name) ?? { frames: 0, sum: 0, most: 0 };
  times.set(name, { frames: time.frames + 1, sum: time.sum + ms, most: Math.max(time.most, ms) });
};

const readDone = (name: string, { gl, asked, spare }: GpuTimer): void => {
  while (asked[0] && gl.getQueryParameter(asked[0], gl.QUERY_RESULT_AVAILABLE) === true) {
    const query = asked.shift();
    if (!query) return;
    const ms = Number(gl.getQueryParameter(query, gl.QUERY_RESULT)) / NS_PER_MS;
    if (ms < BELIEVABLE_MS) note(name, ms);
    spare.push(query);
  }
};

const gpuStart = (name: string, canvas: HTMLCanvasElement): void => {
  const timer = openTimer(canvas);
  if (!timer || timer.gl.isContextLost()) return;
  readDone(name, timer);
  if (timer.current || timer.asked.length >= MOST_OPEN_QUERIES) return;
  timer.current = timer.spare.pop() ?? timer.gl.createQuery();
  if (timer.current) timer.gl.beginQuery(TIME_ELAPSED, timer.current);
};

const gpuEnd = (canvas: HTMLCanvasElement): void => {
  const timer = timers.get(canvas);
  if (!timer?.current) return;
  timer.gl.endQuery(TIME_ELAPSED);
  timer.asked.push(timer.current);
  timer.current = null;
};

const takeGpuTimes = (): Record<string, GpuShare> => {
  const taken = Object.fromEntries([...times].map(([name, { frames, sum, most }]) => [name, { mean: sum / frames, most }]));
  times.clear();
  return taken;
};

const performanceGpu = { start: gpuStart, end: gpuEnd, take: takeGpuTimes };

export { performanceGpu };
