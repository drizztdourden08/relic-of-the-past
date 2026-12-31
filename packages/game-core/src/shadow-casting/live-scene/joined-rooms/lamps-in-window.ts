/* @layer bridge-wasm @kind logic */
import type { LampPicture } from '../../height-scene';
import type { Rect } from '../../joined-land';
import { movedLamps } from '../moved-lamps';
import type { KeptRoom } from './joined-rooms.type';

const lampsInWindow = ({ seen: { room, home }, keeper: { state } }: KeptRoom, window: Rect): LampPicture[] =>
  (state.scene ? movedLamps(state, room) : []).map((lamp) => ({ ...lamp, left: lamp.left + home[0] - window.left, top: lamp.top + home[1] - window.top }))
    .filter(({ left, top, width, height }) => left >= 0 && top >= 0 && left + width <= window.right - window.left && top + height <= window.bottom - window.top);

export { lampsInWindow };
