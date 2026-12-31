/* @layer bridge-wasm @kind logic */
import { PLAN_CHANNELS } from '../height-scene/height-scene.constants';
import type { LightScene, PieceSide } from '../height-scene';
import { areaLift } from './area-lift';
import { MOST_LEVELLED } from './joined-land.constants';
import type { LandPiece } from './joined-land.type';
import { meetingParts } from './meeting-parts';
import { smoothAlong } from './smooth-along';

type Sides = Record<PieceSide, Float32Array | null>;

const groundOf = ({ plan, width }: LightScene, x: number, y: number): number => plan[(y * width + x) * PLAN_CHANNELS] ?? 0;

const sideOf = (sides: Sides, side: PieceSide, length: number): Float32Array => (sides[side] ??= new Float32Array(length));

const levelPair = ([one, own]: readonly [LandPiece, Sides], [other, theirs]: readonly [LandPiece, Sides]): void => {
  const [x, y] = [other.home[0] - one.home[0], other.home[1] - one.home[1]], { width, height } = one.scene, isBeside = x === width;
  if (!isBeside && y !== height) return;
  const shift = isBeside ? y : x, from = Math.max(0, shift), to = Math.min(isBeside ? height : width, shift + (isBeside ? other.scene.height : other.scene.width));
  if (to <= from) return;
  const lift = areaLift(other.area) - areaLift(one.area), gaps = new Float32Array(to - from);
  for (const [first, last] of meetingParts(one.area, other.area)) {
    for (let at = first; at < Math.min(last, gaps.length); at += 1) {
      const along = from + at;
      const gap = lift + (isBeside ? groundOf(other.scene, 0, along - y) - groundOf(one.scene, width - 1, along) : groundOf(other.scene, along - x, 0) - groundOf(one.scene, along, height - 1));
      gaps[at] = Math.abs(gap) > MOST_LEVELLED ? 0 : gap;
    }
  }
  const smooth = smoothAlong(gaps), mine = sideOf(own, isBeside ? 'right' : 'bottom', isBeside ? height : width), their = sideOf(theirs, isBeside ? 'left' : 'top', isBeside ? other.scene.height : other.scene.width);
  for (const [at, gap] of smooth.entries()) {
    mine[from + at] = gap / 2;
    their[from + at - shift] = -gap / 2;
  }
};

const levelSides = (pieces: readonly LandPiece[]): readonly Sides[] => {
  const all = pieces.map((piece) => [piece, { left: null, right: null, top: null, bottom: null } as Sides] as const);
  for (const one of all) for (const other of all) if (one !== other) levelPair(one, other);
  return all.map(([, sides]) => sides);
};

export { levelSides };
