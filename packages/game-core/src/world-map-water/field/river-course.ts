/* @layer bridge-wasm @kind logic */
import { NO_LANDING, RIVER } from '../world-map-water.constants';
import type { WaterBodies, WaterGround } from '../world-map-water.type';
import { nearestLanding } from './nearest-landing';
import { walkUpstream } from './walk-upstream';

const riverCourse = (bodies: WaterBodies, mouth: readonly number[], ground: WaterGround): Uint16Array => {
  const { depth, size } = ground;
  const course = new Uint16Array(size * size).fill(RIVER.unreached);
  const banksOf = (cells: readonly number[]): number[] => cells.filter((at) => depth[at] === 1);
  mouth.forEach((at) => { course[at] = 0; });
  walkUpstream(course, mouth, ground);
  const isDry = (body: readonly number[]): boolean => course[body[0] ?? 0] === RIVER.unreached;
  let reached = banksOf(bodies.filter((body) => !isDry(body)).flat());
  let waiting = bodies.filter(isDry).map((body) => ({ body, landing: NO_LANDING }));
  while (waiting.length > 0) {
    waiting = waiting
      .map(({ body, landing }) => ({ body, landing: nearestLanding(banksOf(body), reached, size, landing) }))
      .sort((a, b) => a.landing.gap - b.landing.gap);
    const next = waiting.shift();
    if (!next) break;
    const { body, landing } = next;
    const start = landing.at >= 0 ? landing.at : Math.max(...body);
    course[start] = landing.at >= 0 ? (course[landing.from] ?? 0) + landing.gap * RIVER.straight : 0;
    walkUpstream(course, [start], ground);
    reached = banksOf(body);
  }
  return course.map((way) => Math.round(way / RIVER.straight));
};

export { riverCourse };
