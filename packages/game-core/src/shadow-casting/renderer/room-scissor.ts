/* @layer bridge-wasm @kind logic */
import type { Box } from '../gl-passes';
import { landScissor, rectMoved, type Rect } from '../joined-land';
import { seenOf } from './joined-slot/seen-of';
import type { LightFrame } from './renderer.type';

const roomScissor = (rect: Rect, frame: Pick<LightFrame, 'places' | 'view'>, target: { width: number; height: number }): Box | null => {
  const place = frame.places[0];
  if (!place) return null;
  const seen = rectMoved(seenOf(frame), ...place.home);
  const cut = landScissor({ land: rect, seen, target, isFlipped: true });
  return cut && [...cut];
};

export { roomScissor };
