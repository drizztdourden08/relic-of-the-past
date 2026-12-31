/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../../height-scene';
import type { PixelPart } from '../frame-light.type';
import type { JoinedSlot } from './joined-slot.type';
import { layPanes } from './lay-panes';
import { layPiece } from './lay-piece';
import { noteChange } from './note-change';
import { sourceLayers } from './source-layers';

const changeJoined = (gl: WebGL2RenderingContext, slot: JoinedSlot, { before, scene }: { before: LightScene; scene: LightScene }, { x, y, width, height }: PixelPart): void => {
  const { sources } = slot, known = slot.laid.find((piece) => piece.scene === before);
  if (!sources || !known) return;
  const piece = { ...known, scene }, part = { left: known.left + x, top: known.top + y, right: known.left + x + width, bottom: known.top + y + height };
  layPiece(gl, sources, piece, part);
  noteChange(slot, sourceLayers(sources));
  slot.laid = slot.laid.map((one) => (one === known ? piece : one));
  slot.changed = [...slot.changed, part];
  layPanes(gl, slot, slot.laid);
};

export { changeJoined };
