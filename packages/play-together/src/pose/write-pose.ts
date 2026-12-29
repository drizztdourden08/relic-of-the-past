/* @layer shared-together @kind logic */
import { ENTRIES_AT, ENTRY_BYTES, POSE_VERSION, TILES_AT } from './pose.constants';
import type { Pose } from './pose.type';

/** Packs a pose without unused entries: 40 bytes and 5 for each entry. */
const writePose = (pose: Pose): Uint8Array<ArrayBuffer> => {
  const { gear, tiles, entries } = pose;
  const bytes = new Uint8Array(ENTRIES_AT + entries.length * ENTRY_BYTES);
  const view = new DataView(bytes.buffer);
  bytes.set([POSE_VERSION, pose.flags, pose.module, pose.submodule]);
  [pose.room, pose.area, pose.entrance, pose.x, pose.y, pose.z].forEach((word, i) => view.setUint16(4 + i * 2, word, true));
  bytes.set([pose.floor, pose.facing, gear.sword, gear.shield, gear.outfit, gear.gloves, entries.length, pose.palace], 16);
  tiles.forEach((tile, i) => view.setUint16(TILES_AT + i * 2, tile, true));
  entries.forEach(({ dx, dy, tile, attr, large }, i) => {
    bytes.set([dx, dy, tile, attr, (large ? 1 : 0) | (dy < 0 ? 2 : 0)], ENTRIES_AT + i * ENTRY_BYTES);
  });
  return bytes;
};

export { writePose };
