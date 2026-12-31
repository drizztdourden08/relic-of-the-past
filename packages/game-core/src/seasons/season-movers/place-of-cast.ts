/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame';
import { LINK_KIND, LINK_PLACE, OVAL_REACH } from './season-movers.constants';
import type { BlowFacts, StirFrame } from './season-movers.type';

const placeOfCast = (cast: CoreCast, { left, top }: Pick<StirFrame, 'left' | 'top'>, facts: BlowFacts | null): { x: number; y: number; width: number } => {
  const { kind, ground, bottom, height } = cast;
  if (kind === LINK_KIND && facts) return { x: facts.link.x + LINK_PLACE.x, y: facts.link.y + LINK_PLACE.foot, width: LINK_PLACE.width };
  const foot = ground >= 0 && ground - bottom <= height + OVAL_REACH ? ground : bottom + height;
  return { x: left + (cast.left + cast.right + 1) / 2, y: top + foot, width: cast.right - cast.left };
};

export { placeOfCast };
