/* @layer bridge-wasm @kind logic */
import type { Rect } from './joined-land.type';
import { rectShared } from './rect-shared';

interface LandOnScreen {
  land: Rect;
  seen: Rect;
  target: { width: number; height: number };
  isFlipped: boolean;
}

const landScissor = ({ land, seen, target, isFlipped }: LandOnScreen): readonly [x: number, y: number, width: number, height: number] | null => {
  const cut = rectShared(land, seen);
  if (!cut) return null;
  const across = target.width / (seen.right - seen.left), down = target.height / (seen.bottom - seen.top);
  const from = Math.round((cut.left - seen.left) * across), to = Math.round((cut.right - seen.left) * across), high = Math.round((cut.top - seen.top) * down), low = Math.round((cut.bottom - seen.top) * down);
  return [from, isFlipped ? target.height - low : high, to - from, low - high];
};

export { landScissor };
