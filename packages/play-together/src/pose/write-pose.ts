/* @layer shared-together @kind logic */
import { ENTRIES_AT, ENTRY_BYTES, LARGE_BIT, NINTH_BIT, POSE_VERSION, TILES_AT } from './pose.constants';
import type { Pose } from './pose.type';

const writePose = (pose: Pose): Uint8Array<ArrayBuffer> => {
  const { gear, tiles, entries } = pose;
  const bytes = new Uint8Array(ENTRIES_AT + entries.length * ENTRY_BYTES);
  const view = new DataView(bytes.buffer);
  bytes.set([POSE_VERSION, pose.flags, pose.module, pose.submodule]);
  [pose.room, pose.area, pose.entrance, pose.x, pose.y, pose.z].forEach((word, i) => view.setUint16(4 + i * 2, word, true));
  bytes.set([pose.floor, pose.facing, gear.sword, gear.shield, gear.outfit, gear.gloves, entries.length, pose.palace], 16);
  tiles.forEach((tile, i) => view.setUint16(TILES_AT + i * 2, tile, true));
  entries.forEach(({ dx, dy, tile, attr, large }, i) => {
    bytes.set([dx, dy, tile, attr, (large ? LARGE_BIT : 0) | (dy < 0 ? NINTH_BIT : 0)], ENTRIES_AT + i * ENTRY_BYTES);
  });
  return bytes;
};

export { writePose };
