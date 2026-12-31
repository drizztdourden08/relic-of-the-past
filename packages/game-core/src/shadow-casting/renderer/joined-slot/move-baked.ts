/* @layer bridge-wasm @kind logic */
import { createLayer } from '../../gl-passes/create-layer';
import { rectMoved, rectShared } from '../../joined-land';
import type { Rect } from '../../joined-land';
import { heightLayer } from './height-layer';
import type { JoinedSlot } from './joined-slot.type';
import { movedLayer } from './moved-layer';

const moveBaked = (gl: WebGL2RenderingContext, slot: JoinedSlot, [across, down]: readonly [number, number], whole: Rect): void => {
  const { layers, spares, lit } = slot, { raw, light, shade, tint } = layers;
  const stays = lit.light && rectShared(rectMoved(lit.light, -across, -down), whole);
  slot.lit = { light: stays, flash: null, lamps: null };
  if (!stays) return;
  const moved = (layer: typeof raw, sort: 'colors' | 'heights') => {
    if (!layer) return null;
    const scale = layer.width / whole.right, create = sort === 'heights' ? heightLayer : createLayer;
    return movedLayer(gl, spares, { layer, sort, across: across * scale, down: down * scale, create: () => create(gl, layer.width, layer.height) });
  };
  Object.assign(layers, { raw: moved(raw, 'colors'), light: moved(light, 'colors'), shade: moved(shade, 'heights'), tint: moved(tint, 'colors') });
};

export { moveBaked };
