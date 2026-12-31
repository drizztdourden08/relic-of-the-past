/* @layer bridge-wasm @kind logic */
import { FRAME_MS, SPIN } from './ground-blades.constants';
import type { KnownTrap, Point, TrapHit } from './ground-blades.type';
import { HUB_STEPS } from './hub-steps.constants';

const wayOf = ([x, y]: Point): number => Math.sign(Math.abs(x) >= Math.abs(y) ? x : y);

const turnHub = ({ turn, time }: KnownTrap, way: Point, hit: TrapHit | undefined, now: number): number => {
  const frames = Math.min(SPIN.mostFrames, (now - time) / FRAME_MS), since = hit ? (now - hit.time) / FRAME_MS : SPIN.kickFrames;
  const kick = Math.max(0, 1 - since / SPIN.kickFrames) * SPIN.kickPerFrame * frames;
  return (turn + wayOf(way) * ((Math.abs(way[0]) + Math.abs(way[1])) / SPIN.pxPerStep + kick)) % HUB_STEPS;
};

export { turnHub };
