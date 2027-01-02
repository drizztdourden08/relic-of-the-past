/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { doorwayRow } from './doorway-row';
import { DARKEST_FLOOR, DOOR_OPENING, ROOM_SIDE, WAYS } from './room-scene.constants';
import type { ColorAt, TilePixel } from './room-scene.type';

const fillRow = (edges: Map<number, TilePixel['color']>, colorAt: ColorAt, x: number, y: number): void => {
  const dark = (across: number): boolean => Math.max(...colorAt(across, y)) < DARKEST_FLOOR;
  for (const direction of [-1, 1]) {
    const first = direction === -1 ? x - 9 : x + 8;
    if (!dark(first) || !dark(first + direction) || dark(first + 2 * direction)) continue;
    for (const across of [first, first + direction]) {
      const sample = colorAt(across - direction * 8, y);
      if (!dark(across - direction * 8)) edges.set(y * ROOM_SIDE + across, sample);
    }
  }
};

const doorFloorEdges = (lights: readonly RoomLight[], colorAt: ColorAt): Map<number, TilePixel['color']> => {
  const edges = new Map<number, TilePixel['color']>();
  for (const { kind, x, y, faces } of lights) {
    const down = WAYS.get(faces)?.[1];
    if (kind !== 'door' || !down) continue;
    for (let out: number = DOOR_OPENING.from; out < DOOR_OPENING.to; out += 1) {
      const at = doorwayRow(y, down, out);
      fillRow(edges, colorAt, x, at);
    }
  }
  return edges;
};

export { doorFloorEdges };
