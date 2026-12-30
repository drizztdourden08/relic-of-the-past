/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from '../dev-tools/core-number-call';
import type { DevCore } from '../dev-tools/dev-tools.type';
import { ROOM_CHESTS, TAG_BITS, TAG_MASK } from './path-view.constants';
import type { PathRoomSecret } from './path-view.type';

const readPathRoomSecret = (core: DevCore): PathRoomSecret | null => {
  const read = coreNumberCall(core, 'WasmPathRoomSecret');
  if (read === 0) return null;
  return {
    chests: new Set(ROOM_CHESTS.filter((chest) => (read & (1 << chest)) !== 0)),
    tags: [(read >> TAG_BITS) & TAG_MASK, (read >> (TAG_BITS * 2)) & TAG_MASK],
  };
};

export { readPathRoomSecret };
