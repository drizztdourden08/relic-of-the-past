/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from './core-number-call';
import { FLOOR_CELLS, SECRET_BYTES, SECRET_SPAN } from './dev-tools.constants';
import type { DevCore, RoomSecret } from './dev-tools.type';

const readRoomSecrets = (core: DevCore): RoomSecret[] => {
  const base = coreNumberCall(core, 'WasmDevRoomSecrets');
  if (base <= 0) return [];
  const bytes = core.HEAPU8;
  return Array.from({ length: bytes[base] ?? 0 }, (_unused, index) => {
    const at = base + 1 + index * SECRET_BYTES;
    const cell = ((bytes[at] ?? 0) | ((bytes[at + 1] ?? 0) << 8)) >> 1;
    return {
      floor: cell >= FLOOR_CELLS ? 1 : 0,
      row: Math.floor((cell % FLOOR_CELLS) / SECRET_SPAN),
      col: cell % SECRET_SPAN,
      item: bytes[at + 2] ?? 0,
    };
  });
};

export { readRoomSecrets };
