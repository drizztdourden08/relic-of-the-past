/* @layer bridge-wasm @kind logic */
import { createJoinedSlot, dropSpares, IDLE_PICTURES, releaseSlot } from './joined-slot';
import type { Renderer } from './renderer-state.type';

const restIdleSlot = (renderer: Renderer): void => {
  const { gl, joined, joinedLand, joinedRooms, isJoined } = renderer;
  if (!isJoined) return;
  joined.idle = 0;
  const idle = joined.isInside ? joinedLand : joinedRooms;
  idle.idle += 1;
  if (idle.idle !== IDLE_PICTURES) return;
  if (joined.isInside) {
    dropSpares(gl, idle);
    return;
  }
  releaseSlot(gl, joinedRooms);
  renderer.joinedRooms = createJoinedSlot(gl, true);
};

export { restIdleSlot };
