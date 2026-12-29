/* @layer shared-together @kind logic */
import { ENTRIES_AT, ENTRY_BYTES, MAX_ENTRIES, POSE_LIMIT, POSE_VERSION, TILE_RANGES } from './pose.constants';
import type { Pose } from './pose.type';
import { readEntries } from './read-entries';
import { readTiles } from './read-tiles';

/** Reads a packed pose, with or without the unused entries at its end. Null for anything the core would refuse. */
const readPose = (bytes: Uint8Array): Pose | null => {
  if (bytes.length < ENTRIES_AT || bytes[0] !== POSE_VERSION) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const u8 = (at: number): number => view.getUint8(at);
  const u16 = (at: number): number => view.getUint16(at, true);
  const count = u8(22);
  if (count > MAX_ENTRIES || bytes.length < ENTRIES_AT + count * ENTRY_BYTES) return null;
  const gear = { sword: u8(18), shield: u8(19), outfit: u8(20), gloves: u8(21) };
  const floor = u8(16);
  if (floor > POSE_LIMIT.floor || gear.sword > POSE_LIMIT.sword || gear.shield > POSE_LIMIT.shield) return null;
  if (gear.outfit > POSE_LIMIT.outfit || gear.gloves > POSE_LIMIT.gloves) return null;
  const tiles = count === 0 ? TILE_RANGES.map(({ first }) => first) : readTiles(view);
  const entries = readEntries(view, count);
  if (tiles === null || entries === null) return null;
  return {
    flags: u8(1), module: u8(2), submodule: u8(3),
    room: u16(4), area: u16(6), entrance: u16(8), palace: u8(23),
    x: u16(10), y: u16(12), z: u16(14), floor, facing: u8(17),
    gear, tiles, entries,
  };
};

export { readPose };
