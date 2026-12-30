/* @layer bridge-wasm @kind logic */
import type { Blade, BladeWish, Point, Spark } from '../sword-glow.type';
import { arcPoints } from './arc-points';
import { CALM_SHARE, DRIFT, FARTHEST_MOVE, FRAME_MS, HELD_MS, JITTER, LASTS_MS, LEAST_MOVE, MOST_SPARKS, PALE_SHARE, PER_PX, STAR_SHARE } from './blade-sparks.constants';

interface SparkFrame {
  blade: Blade | null;
  world: Point;
  time: number;
  wish: BladeWish;
}

const moved = ([x, y]: Point, [across, down]: Point): Point => [x + across, y + down];
const jitter = (): number => (Math.random() * 2 - 1) * JITTER;

const createSparks = (): { follow: (frame: SparkFrame) => readonly Spark[]; clear: () => void } => {
  const now: { sparks: Spark[]; tip: Point | null; nextHeld: number } = { sparks: [], tip: null, nextHeld: 0 };

  const sparkAt = (at: Point, along: Point, out: Point, born: number, { isSpinning, isCalm }: BladeWish): Spark => {
    const push = 0.4 + Math.random() * 0.9;
    return {
      x: at[0] + jitter(), y: at[1] + jitter(), born, lasts: (LASTS_MS.least + Math.random() ** 2 * LASTS_MS.spread) * (isSpinning ? LASTS_MS.spin : 1),
      across: (along[0] * DRIFT.along + out[0] * DRIFT.out) * push, down: (along[1] * DRIFT.along + out[1] * DRIFT.out) * push - DRIFT.rise,
      isStar: Math.random() < STAR_SHARE, isPale: !isCalm && Math.random() < PALE_SHARE,
    };
  };

  const swept = (from: Point, to: Point, body: Point, { time, wish }: SparkFrame): Spark[] => {
    const far = Math.hypot(to[0] - from[0], to[1] - from[1]);
    if (far < LEAST_MOVE || far > FARTHEST_MOVE) return [];
    const wanted = far * (wish.isSpinning ? PER_PX.spin : PER_PX.swing) * (wish.isCalm ? CALM_SHARE : 1);
    return arcPoints(body, from, to, Math.floor(wanted + Math.random())).map(({ at, along, out, share }) => sparkAt(at, along, out, time - (1 - share) * FRAME_MS, wish));
  };

  const held = (tip: Point, { time, wish }: SparkFrame): Spark[] => {
    if (time < now.nextHeld) return [];
    now.nextHeld = time + HELD_MS * (0.6 + Math.random() * 0.8) * (wish.isCalm ? 2 : 1);
    return [sparkAt(tip, [0, 0], [0, 0], time, wish)];
  };

  return {
    clear: () => Object.assign(now, { sparks: [], tip: null }),
    follow: (frame) => {
      const { blade, world, time } = frame, tip = blade ? moved(blade.tip, world) : null;
      const living = now.sparks.filter(({ born, lasts }) => time - born < lasts);
      const fresh = blade && tip && now.tip ? [...swept(now.tip, tip, moved(blade.body, world), frame), ...held(tip, frame)] : [];
      now.sparks = [...living, ...fresh].slice(-MOST_SPARKS);
      now.tip = tip;
      return now.sparks;
    },
  };
};

export { createSparks };
