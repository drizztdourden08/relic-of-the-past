/* @layer bridge-wasm @kind logic */
import { rectGrown, rectShared } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { REACH_PX, rulesFor } from '../ground-bake';
import type { GroundBake } from '../ground-bake';
import type { BakeJob } from './create-joined-bake.type';
import { BAND_PX } from './joined-ground.constants';

const jobsOver = (bake: GroundBake, part: Rect): readonly BakeJob[] => {
  const box = rectShared(rectGrown(part, REACH_PX), { left: 0, top: 0, right: bake.width, bottom: bake.height });
  if (!box) return [];
  const bands = Array.from({ length: Math.ceil((box.bottom - box.top) / BAND_PX) }, (_, at): Rect => ({ ...box, top: box.top + at * BAND_PX, bottom: Math.min(box.bottom, box.top + (at + 1) * BAND_PX) }));
  const jobs: BakeJob[] = [{ rule: null, box }, ...rulesFor(bake).flatMap((rule) => bands.map((band): BakeJob => ({ rule, box: band })))];
  const last = jobs.at(-1);
  if (last) last.publish = box;
  return jobs;
};

export { jobsOver };
