/* @layer bridge-wasm @kind logic */
import type { Layer } from '../gl-passes';
import { castLength } from './cast-length';
import { CAST_DROP } from './renderer.constants';
import type { CastLight, LitPlace, StandingCast } from './renderer.type';

const castBox = (cast: StandingCast, view: LitPlace & { width: number }, light: CastLight, target: Layer) => {
  const { flat } = light;
  const scale = target.width / view.width;
  const tall = castLength((cast.foot - cast.top) * cast.upright + CAST_DROP, light) + 6;
  const x = cast.x - view.left, y = cast.foot - view.top;
  const left = x - cast.halfWidth - 6 - Math.max(0, flat[0]) * tall;
  const right = x + cast.halfWidth + 6 + Math.max(0, -flat[0]) * tall;
  const up = y - 48 - Math.max(0, flat[1]) * tall;
  const down = y + 10 + Math.max(0, -flat[1]) * tall;
  const from = Math.max(0, Math.floor(left * scale)), to = Math.min(target.width, Math.ceil(right * scale));
  const above = Math.max(0, Math.floor(up * scale)), below = Math.min(target.height, Math.ceil(down * scale));
  return to > from && below > above ? [from, above, to - from, below - above] as const : null;
};

export { castBox };
