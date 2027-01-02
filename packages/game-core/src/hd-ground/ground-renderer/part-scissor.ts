/* @layer bridge-wasm @kind logic */
import { rectMoved, rectShared } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import type { JoinedPart } from '../joined-ground';
import type { GroundScene, PictureSize } from './ground-renderer.type';

const partRect = ({ home: [left, top], ground, uncovered }: JoinedPart): Rect | null => {
  const whole: Rect = { left, top, right: left + ground.width, bottom: top + ground.height };
  return uncovered ? rectShared(whole, uncovered) : whole;
};

const partScissor = (part: JoinedPart, { left: viewLeft, top: viewTop, mask }: GroundScene, { width, height }: PictureSize): readonly [number, number, number, number] | null => {
  const rect = partRect(part), cut = rect && rectShared({ left: 0, top: 0, right: mask.width, bottom: mask.height }, rectMoved(rect, -viewLeft, -viewTop));
  if (!cut) return null;
  const across = width / mask.width, down = height / mask.height, from = Math.round(cut.left * across), to = Math.round(cut.right * across), low = Math.round(cut.bottom * down);
  return [from, height - low, to - from, low - Math.round(cut.top * down)];
};

export { partScissor };
