/* @layer bridge-wasm @kind logic */
import type { PassTarget } from '../../shadow-casting/gl-passes';
import { rectShared } from '../../shadow-casting/joined-land';
import type { WaterScene } from '../live-water/live-water.type';
import type { WaterPart, WaterPlace } from '../water-ground';

const partScissor = ({ left, top, width, height }: WaterPart, { home }: WaterPlace, { left: viewLeft, top: viewTop, mask }: WaterScene, target: PassTarget): readonly [number, number, number, number] | null => {
  const x = left + home[0] - viewLeft, y = top + home[1] - viewTop, cut = rectShared({ left: 0, top: 0, right: mask.width, bottom: mask.height }, { left: x, top: y, right: x + width, bottom: y + height });
  if (!cut) return null;
  const across = target.width / mask.width, down = target.height / mask.height, from = Math.round(cut.left * across), to = Math.round(cut.right * across), high = Math.round(cut.top * down), low = Math.round(cut.bottom * down);
  return [from, target.framebuffer === null ? target.height - low : high, to - from, low - high];
};

export { partScissor };
