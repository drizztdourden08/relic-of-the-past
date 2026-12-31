/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import type { Sway } from '../flame-sway';
import type { WindowPatch } from '../windows';
import { windowLevel } from '../windows';
import { paneShare } from './pane-share';
import { patchSway } from './patch-sway';
import { ON_BODY, WAY_POWER } from './renderer.constants';
import { panePlaces } from './joined-slot';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShownPlace, SunLight } from './renderer.type';
import type { LitPatch } from './window-light.type';
import { windowPower } from './window-power';
import { windowScissor } from './window-scissor';

const drawWindows = ({ gl, passes, picture, mask, joined, isJoined }: Renderer, frame: LightFrame, all: readonly ShownPlace[], sun: SunLight): void => {
  const shown = isJoined ? all.flatMap((part) => panePlaces(joined, part)) : all;
  const { view, clock, time, dim } = frame, { core, halo, glint } = windowPower(frame);
  const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  const drawPatch = ({ slot, scene: { panes }, place }: ShownPlace, patch: WindowPatch, powers: Record<'u_core' | 'u_halo' | 'u_glint', number>, { x, y }: Sway): void => {
    const scissor = windowScissor(patch, place, frame, target);
    if (!panes || !scissor || powers.u_core + powers.u_halo + powers.u_glint <= 0) return;
    passes.windows.run({
      target, isFlipped: true, scissor, box: [0, 0, view.width, view.height],
      textures: { u_windows: slot.textures.windows, u_mask: mask, u_picture: picture },
      floats: { ...powers, u_isIris: dim?.isIris ? 1 : 0, u_bright: dim?.bright ?? 1, u_row: patch.row, u_onBody: patch.isDoor ? ON_BODY.door : ON_BODY.window, u_time: time / 1000 },
      vectors: {
        u_frame: [view.width, view.height], u_sheet: [panes.width, panes.height], u_way: [sun.flat[0], sun.flat[1]], u_shift: [x, y],
        u_patch: [patch.x - place.left, patch.y - place.top, patch.width, patch.height],
      },
    });
  };
  const patchesOf = (part: ShownPlace): LitPatch[] =>
    (part.scene.panes?.patches ?? []).filter(({ isDoor }) => (isDoor ? lightSwitches.litDoorways : lightSwitches.litWindows))
      .map((patch) => ({ part, patch, level: windowLevel(patch, clock.hour), sway: patchSway(patch, frame.flame) }));
  const lit = shown.filter(({ isGone }) => !isGone).flatMap(patchesOf);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.DST_COLOR, gl.ONE);
  for (const { part, patch, level, sway } of lit) if (patch.isDoor) drawPatch(part, patch, { u_core: 0, u_halo: level * sway.strength * part.share * frame.strength * WAY_POWER.lit, u_glint: 0 }, sway);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR);
  for (const { part, patch, level, sway } of lit) {
    const u_core = core * level * paneShare(sway) * part.share, u_halo = (patch.isDoor ? WAY_POWER.added * frame.strength : halo) * level * sway.strength * part.share;
    drawPatch(part, patch, { u_core, u_halo, u_glint: glint * (1 - level) * part.share }, sway);
  }
  gl.disable(gl.BLEND);
};

export { drawWindows };
