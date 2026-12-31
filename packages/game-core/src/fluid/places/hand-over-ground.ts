/* @layer bridge-wasm @kind logic */
import { areaRect } from './area-rect';
import { CELL, PLACE_ACROSS, WORD, WORLD_ACROSS } from './hand-over-ground.constants';
import type { Sleeper, TrueCore } from './places.type';

const handOverGround = (core: TrueCore, { core: second, place }: Sleeper): void => {
  if (place === null) return;
  const { x, y, width } = areaRect(place), across = width / CELL;
  const to = core.call('WasmFluidGroundBuffer'), from = second.call('WasmFluidSleepGround');
  const target = core.bytes(), source = second.bytes();
  for (let row = 0; row < across; row += 1) {
    const at = from + row * PLACE_ACROSS * WORD;
    target.set(source.subarray(at, at + across * WORD), to + ((y / CELL + row) * WORLD_ACROSS + x / CELL) * WORD);
  }
};

export { handOverGround };
