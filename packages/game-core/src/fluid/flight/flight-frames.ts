/* @layer bridge-wasm @kind logic */
import { eased } from './eased';
import { evenPoints } from './even-points';
import { HIGH_SCALE, LEAST_SCALE } from './flight.constants';
import type { FlightEnd, FlightFrame, FlightLand, FlightWay } from './flight.type';
import { CLOUD_FRAMES, FRAMES, RISE_FRAMES, SCALE_REACH } from './flight-frames.constants';
import { lengthsOf } from './lengths-of';
import { openScales } from './open-scales';
import { playersAlong } from './players-along';
import { softFloor } from './soft-floor';
import { softStep } from '../../seasons/season-calendar';

const framesFor = (length: number): number => Math.round(Math.min(FRAMES.most, Math.max(FRAMES.least, FRAMES.start + length * FRAMES.perPx)));

const cloudsOf = (scales: readonly number[]): number[] => {
  const near = scales.map((scale) => (scale < LEAST_SCALE ? 0 : Infinity));
  for (let at = 1; at < near.length; at += 1) near[at] = Math.min(near[at] ?? 0, (near[at - 1] ?? 0) + 1);
  for (let at = near.length - 2; at >= 0; at -= 1) near[at] = Math.min(near[at] ?? 0, (near[at + 1] ?? 0) + 1);
  return near.map((frames) => softStep(1 - frames / CLOUD_FRAMES));
};

const flightFrames = (land: FlightLand, { points }: FlightWay, { start, target }: { start: FlightEnd; target: FlightEnd }): FlightFrame[] => {
  const last = framesFor(lengthsOf(points).at(-1) ?? 0) - 1;
  const cameras = evenPoints(points, Array.from({ length: last + 1 }, (_, at) => eased(at / last)));
  const high = Math.min(HIGH_SCALE, land.largest.width / land.view.width, land.largest.height / land.view.height);
  const rises = cameras.map((_, at) => softStep(Math.min(at, last - at) / RISE_FRAMES)), open = openScales(land, cameras), clouds = cloudsOf(open);
  const scales = softFloor(cameras.map((_, at) => Math.min(1 + (high - 1) * (rises[at] ?? 0), (open[at] ?? 1) < LEAST_SCALE ? Infinity : open[at] ?? 1)), SCALE_REACH);
  const players = playersAlong(cameras, scales, { start, target, view: land.view });
  return cameras.map((camera, at) => ({ camera, scale: scales[at] ?? 1, player: players[at] ?? camera, rise: rises[at] ?? 0, cloud: clouds[at] ?? 0 }));
};

export { flightFrames };
