/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame';
import { FORGET_PICTURES, JUMP_PX, LINK_KIND, LINK_WEIGHT, PLAIN_WEIGHT, SMOOTH, SPRITE_KIND, WEIGHTS, WIDTH } from './season-movers.constants';
import type { PastMover } from './season-movers.type';

const weightOf = ({ kind, id }: CoreCast): number => {
  if (kind === LINK_KIND) return LINK_WEIGHT;
  return kind === SPRITE_KIND ? WEIGHTS.get(id) ?? PLAIN_WEIGHT : PLAIN_WEIGHT;
};

const isSame = (known: PastMover | undefined, x: number, y: number, picture: number): known is PastMover =>
  known !== undefined && picture - known.seen <= FORGET_PICTURES && Math.hypot(x - known.x, y - known.y) <= JUMP_PX;

const nextMover = (cast: CoreCast, place: { x: number; y: number; width: number }, { known, picture, ticks }: { known: PastMover | undefined; picture: number; ticks: number }): PastMover => {
  const { x, y, width } = place, height = Math.max(0, cast.height), before = isSame(known, x, y, picture) ? known : undefined;
  const across = before ? before.across + ((x - before.x) / ticks - before.across) * SMOOTH : 0, down = before ? before.down + ((y - before.y) / ticks - before.down) * SMOOTH : 0;
  return {
    key: `${cast.kind}-${cast.id}-${cast.slot}`, x, y, height, across, down, seen: picture, weight: weightOf(cast),
    halfWidth: Math.min(WIDTH.most, Math.max(WIDTH.least, width / 2 - 2)),
    landed: before && before.height > 0 && height === 0 ? before.highest : 0,
    highest: height > 0 ? Math.max(height, before?.highest ?? 0) : 0,
  };
};

export { nextMover };
