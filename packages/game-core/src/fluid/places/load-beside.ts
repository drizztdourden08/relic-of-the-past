/* @layer bridge-wasm @kind logic */
import { areaRect } from './area-rect';
import { SCREEN } from './places.constants';
import type { PictureNow, Sleeper, TrueCore } from './places.type';
import { SIDE_STEPS } from './room-sides.constants';
import type { BesideRoom } from './room-sides.type';

const loadBeside = (core: TrueCore, sleeper: Sleeper, side: number, { place: here }: PictureNow): BesideRoom | null => {
  const [right, down] = SIDE_STEPS[side] ?? [0, 0], place = sleeper.core.call('WasmFluidSleepInRoom', side);
  sleeper.place = place < 0 ? null : place;
  if (place < 0) return null;
  const at = sleeper.core.call('WasmFluidSleepPart'), memory = sleeper.core.bytes(), room = areaRect(place), from = areaRect(here);
  const [left = 0, top = 0, width = 0, height = 0] = new Int32Array(memory.buffer, memory.byteOffset + at, 4);
  const x = from.x + right * SCREEN - room.x, y = from.y + down * SCREEN - room.y;
  core.call('WasmFluidUncover', side, left + x, top + y, width, height);
  return { place, sleeper, x, y };
};

export { loadBeside };
