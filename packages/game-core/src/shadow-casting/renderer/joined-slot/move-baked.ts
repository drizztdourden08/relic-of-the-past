/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../gl-passes';
import { rectMoved, rectShared } from '../../joined-land';
import type { Rect } from '../../joined-land';
import type { JoinedSlot, LayerToMove } from './joined-slot.type';
import { moved } from './moved';

const moveBaked = (gl: WebGL2RenderingContext, slot: JoinedSlot, shift: readonly [number, number], whole: Rect): void => {
  const { layers, lit } = slot, { light, shade, tint } = layers, stays = lit.light && rectShared(rectMoved(lit.light, -shift[0], -shift[1]), whole);
  slot.lit = { light: stays, flash: null, lamps: null };
  if (!stays) return;
  const over = (layer: Layer | null, sort: LayerToMove['sort']): Layer | null => layer && moved(gl, slot, { layer, sort }, shift);
  Object.assign(layers, { light: over(light, 'colors'), shade: over(shade, 'heights'), tint: over(tint, 'colors') });
};

export { moveBaked };
