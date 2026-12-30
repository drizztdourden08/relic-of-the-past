/* @layer bridge-wasm @kind logic */
import { windowLevel } from '../windows';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShownPlace, SunLight } from './renderer.type';
import { windowPower } from './window-power';
import { windowScissor } from './window-scissor';

const drawWindows = ({ gl, passes, mask }: Renderer, frame: LightFrame, shown: readonly ShownPlace[], sun: SunLight): void => {
  const { view, clock, time } = frame, { core, halo, glint } = windowPower(frame);
  const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  const drawPlace = ({ slot, scene: { windows }, place, share }: ShownPlace): void => {
    if (!windows) return;
    for (const patch of windows.patches) {
      const lit = windowLevel(patch, clock.hour), level = lit * share, shine = glint * (1 - lit) * share, scissor = windowScissor(patch, place, frame, target);
      if (!scissor || level + shine <= 0) continue;
      passes.windows.run({
        target, isFlipped: true, scissor, box: [0, 0, view.width, view.height],
        textures: { u_windows: slot.textures.windows, u_mask: mask },
        floats: { u_row: patch.row, u_core: core * level, u_halo: halo * level, u_glint: shine, u_time: time / 1000 },
        vectors: {
          u_frame: [view.width, view.height], u_sheet: [windows.width, windows.height], u_way: [sun.flat[0], sun.flat[1]],
          u_patch: [patch.x - place.left, patch.y - place.top, patch.width, patch.height],
        },
      });
    }
  };
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR);
  shown.filter(({ isGone }) => !isGone).forEach(drawPlace);
  gl.disable(gl.BLEND);
};

export { drawWindows };
