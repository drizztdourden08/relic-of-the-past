/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { doorwayRow } from './doorway-row';
import { DOORWAY_FRAME, DOOR_OPENING, ROOF_MARK, ROOM_SIDE, WAYS } from './room-scene.constants';

const doorwayPixels = ({ x, y, faces }: RoomLight): number[] => {
  const [, down] = WAYS.get(faces) ?? [0, 0], { from, to } = DOOR_OPENING;
  if (down === 0) return [];
  return Array.from({ length: to - from }, (_, row) => doorwayRow(y, down, from + row) * ROOM_SIDE + x - DOORWAY_FRAME)
    .flatMap((start) => Array.from({ length: DOORWAY_FRAME * 2 }, (_, column) => start + column));
};

const keepDoorways = (sky: Uint8Array, lights: readonly RoomLight[]): void => {
  for (const pixel of lights.filter(({ kind }) => kind === 'door').flatMap(doorwayPixels)) {
    if (sky[pixel] === ROOF_MARK) sky[pixel] = 0;
  }
};

export { keepDoorways };
