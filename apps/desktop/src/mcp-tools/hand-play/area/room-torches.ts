/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore, Point } from '@rotp/game-core';
import { tilePixel } from '@rotp/navigation';
import type { RoomFacts, RoomTorch } from '@rotp/navigation';
import { BOSS_ROOM_BYTE, BOSS_TORCH_FRAMES, FRAMES_A_TICK, ROOM_RAM, ROOM_SIDE, TORCH_COUNT, TORCH_FRAMES, TORCH_PLACES_RAM, TORCH_START_RAM, TORCH_TIMERS_RAM } from './room-torches.constants';

const roomTorches = (core: DevCore, origin: Point): Pick<RoomFacts, 'torches' | 'torchFrames'> => {
  const word = (address: number): number => devMemory.read(core, 'ram', address, 2);
  const start = word(TORCH_START_RAM);
  const torches = Array.from({ length: TORCH_COUNT }, (_unused, at) => ({ at, place: word(TORCH_PLACES_RAM + start + at * 2) }))
    .filter(({ place }) => place !== 0)
    .map(({ at, place }): RoomTorch => {
      const cell = place >> 1;
      return {
        position: tilePixel(origin, { row: Math.floor(cell / ROOM_SIDE) % ROOM_SIDE, col: cell % ROOM_SIDE }),
        framesLeft: devMemory.read(core, 'ram', TORCH_TIMERS_RAM + at) * FRAMES_A_TICK,
      };
    });
  const isBossRoom = devMemory.read(core, 'ram', ROOM_RAM) === BOSS_ROOM_BYTE;
  return { torches, torchFrames: isBossRoom ? BOSS_TORCH_FRAMES : TORCH_FRAMES };
};

export { roomTorches };
