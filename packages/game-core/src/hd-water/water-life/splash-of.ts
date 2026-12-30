/* @layer bridge-wasm @kind logic */
import { DROP_PX, RISE_SHARE, SPLASH_SHARE } from './water-life.constants';
import type { Body, BodyPast, LifeFrame, Splash } from './water-life.type';

const kindOf = ({ isAtWater, isFlat, isWhirl }: Body, past: BodyPast): Splash['kind'] | null => {
  if (past.isWhirl !== isWhirl) return 'rise';
  if (isFlat || isWhirl || past.isAtWater === isAtWater) return null;
  if (!isAtWater) return 'out';
  return past.height < DROP_PX ? null : 'fall';
};

const splashOf = (body: Body, past: BodyPast | undefined, { left, top, time }: LifeFrame): Splash | null => {
  const { x, foot, halfWidth, isSplash } = body, at = { x: x + left, foot: foot + top, start: time };
  if (!past) return isSplash ? { ...at, kind: 'fall', radius: halfWidth * SPLASH_SHARE } : null;
  const kind = kindOf(body, past);
  if (!kind) return null;
  return { ...at, kind, radius: kind === 'rise' ? Math.max(halfWidth, past.halfWidth) * RISE_SHARE : halfWidth };
};

export { splashOf };
