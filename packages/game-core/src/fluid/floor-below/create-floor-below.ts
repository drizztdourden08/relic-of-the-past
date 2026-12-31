/* @layer bridge-wasm @kind logic */
import { fluidNow } from '../fluid-now';
import { areaRect } from '../places/area-rect';
import { PIXEL, ROOM_PLACES, SCREEN } from '../places/places.constants';
import { raised } from '../places/raised';
import type { PictureNow } from '../places/places.type';
import { ABOVE, BESIDE, DRAW_EVERY } from './floor-below.constants';
import type { FloorBelowKeeper, FloorBelowOptions } from './floor-below.type';

const SIZE = SCREEN * SCREEN * PIXEL;

const createFloorBelow = ({ core, second, flags }: FloorBelowOptions): FloorBelowKeeper => {
  const now = { above: -1, below: -1, pixels: 0, drawnAt: 0, serial: 0, shift: [0, 0] as readonly [number, number] };

  const draw = (frame: number): void => {
    const { x, y } = raised(areaRect(ROOM_PLACES + now.below)), [right, down] = now.shift;
    second.call('WasmFluidSleepFrame', x + BESIDE, y + ABOVE, 1, now.pixels, SCREEN * PIXEL, flags());
    now.drawnAt = frame;
    now.serial += 1;
    fluidNow.below = { pixels: second.bytes().slice(now.pixels, now.pixels + SIZE), x: right, y: down, serial: now.serial };
  };

  const load = (below: number, frame: number): void => {
    now.pixels = second.copyFrom(core.bytes(), core.call('WasmFluidMemoryEnd'), SIZE);
    second.call('WasmFluidSleepBudget', BESIDE, ABOVE);
    if (second.call('WasmFluidSleepBelow') === 0) return;
    const memory = second.bytes(), [right = 0, down = 0] = new Int32Array(memory.buffer, memory.byteOffset + second.call('WasmFluidBelowShift'), 2);
    Object.assign(now, { below, shift: [right, down] });
    draw(frame);
  };

  const rest = (): void => {
    now.above = now.below = -1;
    fluidNow.below = null;
  };

  return {
    rest,
    step: ({ place, frame, isBusy }: PictureNow) => {
      if (now.above !== place) {
        if (isBusy) return false;
        rest();
        now.above = place;
        const below = core.call('WasmFluidRoomBelow');
        if (below >= 0) load(below, frame);
        return below >= 0;
      }
      if (now.below >= 0 && frame - now.drawnAt >= DRAW_EVERY) draw(frame);
      return false;
    },
  };
};

export { createFloorBelow };
