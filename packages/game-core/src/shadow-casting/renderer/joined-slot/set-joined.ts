/* @layer bridge-wasm @kind logic */
import type { LightScene, ScenePiece } from '../../height-scene';
import { rectMoved, rectShared, rectsWithout } from '../../joined-land';
import type { JoinedLand, Rect } from '../../joined-land';
import { canCopyHeights } from './can-copy-heights';
import type { JoinedSlot } from './joined-slot.type';
import { dropSpares } from './drop-spares';
import { layPanes } from './lay-panes';
import { layPiece } from './lay-piece';
import { moveBaked } from './move-baked';
import { moveSources } from './move-sources';
import { openSources } from './open-sources';
import { showSources } from './show-sources';
import { sourceLayers } from './source-layers';
import { noteChange } from './note-change';

const wholeOf = ({ width, height }: LightScene): Rect => ({ left: 0, top: 0, right: width, bottom: height });

const rectOf = ({ left, top, scene }: ScenePiece): Rect => ({ left, top, right: left + scene.width, bottom: top + scene.height });

const isLaid = (laid: readonly ScenePiece[], { left, top, scene }: ScenePiece): boolean =>
  laid.some((known) => known.scene === scene && known.left === left && known.top === top);

const openAnew = (gl: WebGL2RenderingContext, slot: JoinedSlot, { scene: { width, height } }: JoinedLand): void => {
  for (const { framebuffer, texture } of slot.sources ? sourceLayers(slot.sources) : []) {
    gl.deleteFramebuffer(framebuffer);
    gl.deleteTexture(texture);
  }
  dropSpares(gl, slot);
  Object.assign(slot, { laid: [], changed: [], waiting: [], lit: { light: null, flash: null, lamps: null } });
  showSources(gl, slot, openSources(gl, width, height, slot.isInside));
};

const moveOver = (gl: WebGL2RenderingContext, slot: JoinedSlot, land: JoinedLand): Rect | null => {
  const { window, scene } = land;
  const whole = wholeOf(scene), before = slot.window, { sources } = slot;
  if (!sources || !before || sources.surface.width !== scene.width || sources.surface.height !== scene.height) {
    openAnew(gl, slot, land);
    return null;
  }
  const across = window.left - before.left, down = window.top - before.top;
  if (across === 0 && down === 0) return whole;
  if (!canCopyHeights(gl)) {
    openAnew(gl, slot, land);
    return null;
  }
  showSources(gl, slot, moveSources(gl, slot, sources, [across, down]));
  moveBaked(gl, slot, [across, down], whole);
  slot.laid = slot.laid.map((piece) => ({ ...piece, left: piece.left - across, top: piece.top - down }));
  slot.ahead = null;
  slot.changed = slot.changed.map((part) => rectMoved(part, -across, -down));
  slot.waiting = slot.waiting.flatMap((part) => rectShared(rectMoved(part, -across, -down), whole) ?? []);
  return rectShared(whole, { left: -across, top: -down, right: whole.right - across, bottom: whole.bottom - down });
};

const setJoined = (gl: WebGL2RenderingContext, slot: JoinedSlot, land: JoinedLand): void => {
  const pieces = land.scene.pieces ?? [], whole = wholeOf(land.scene), kept = moveOver(gl, slot, land), { sources } = slot;
  if (!sources) return;
  const fresh = pieces.filter((piece) => !isLaid(slot.laid, piece)), strips = rectsWithout(whole, kept);
  const uploaded = fresh.length + strips.length > 0;
  if (uploaded) noteChange(slot, sourceLayers(sources));
  for (const piece of pieces) for (const part of fresh.includes(piece) ? [whole] : strips) layPiece(gl, sources, piece, part);
  if (kept) slot.changed = [...slot.changed, ...fresh.map(rectOf)];
  layPanes(gl, slot, pieces);
  Object.assign(slot, { scene: land.scene, window: land.window, laid: pieces });
  slot.lit.lamps = null;
  slot.baked.beams = '';
  if (!uploaded || !sources.glass) return;
  gl.bindTexture(gl.TEXTURE_2D, sources.glass.texture);
  gl.generateMipmap(gl.TEXTURE_2D);
};

export { setJoined };
