/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame/core-frame.type';
import { depthAt } from './depth-at';
import { AROUND, FLAT_IDS, LOW_PX, OVAL_REACH, RIVER_ZORA, SPRITE, STANDING_KINDS, WHIRL_ID, ZORA_WIDTH } from './water-life.constants';
import { isFloatingGift } from './is-floating-gift';
import { isSplashCast } from './is-splash-cast';
import { sunkOf } from './sunk-of';
import type { Body, LifeFrame } from './water-life.type';

const footOf = ({ ground, bottom, height }: CoreCast): number => (ground >= 0 && ground - bottom <= height + OVAL_REACH ? ground : bottom + height);

const isTurning = (cast: CoreCast, isBlue: boolean): boolean => cast.kind === SPRITE && !isFloatingGift(cast) && (cast.id === WHIRL_ID || isBlue);

const isLying = ({ kind, id, left, right }: CoreCast): boolean =>
  kind === SPRITE && FLAT_IDS.has(id) && (id !== RIVER_ZORA || right - left < ZORA_WIDTH * 2);

const isWetAround = (places: LifeFrame['places'], x: number, y: number): boolean =>
  AROUND.some(([across, down]) => depthAt(places, x + across, y + down) !== 'dry');

const bodiesOf = ({ casts, places, shown, left, top }: LifeFrame, blue: ReadonlySet<number>): Body[] => casts.flatMap((cast, at) => {
  const { kind, id, slot, height, right } = cast;
  if (!STANDING_KINDS.has(kind) || right < cast.left) return [];
  const x = (cast.left + right + 1) / 2, foot = footOf(cast);
  const isBlue = blue.has(at + 1), isSplash = isSplashCast(cast, isBlue);
  const depth = depthAt(places, x + left, foot - 1 + top);
  return [{
    number: at + 1, key: `${kind}:${slot}:${id}`, cast, x, foot, halfWidth: (right - cast.left + 1) / 2, depth,
    isBlue, isWhirl: !isSplash && isTurning(cast, isBlue) && isWetAround(places, x + left, foot + top),
    isFlat: isSplash || isLying(cast) || isFloatingGift(cast), isSplash,
    isAtWater: depth !== 'dry' && height <= LOW_PX, sunk: shown.hasWake && height <= LOW_PX ? sunkOf(cast, depth) : 0,
  }];
});

export { bodiesOf };
