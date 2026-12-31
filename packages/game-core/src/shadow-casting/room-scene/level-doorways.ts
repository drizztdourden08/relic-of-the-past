/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import type { GroundBase } from '../height-scene';
import { doorwayRow } from './doorway-row';
import { DARKEST_FLOOR, DOOR_OPENING, DOOR_ROWS, ROOM_SIDE, WAYS } from './room-scene.constants';
import type { ColorAt } from './room-scene.type';

const doorwayGround = ({ x, y, faces }: RoomLight, colorAt: ColorAt): number[] => {
  const [, down] = WAYS.get(faces) ?? [0, 0], { halfWidth, from } = DOOR_OPENING, { widens, threshold, end, wide } = DOOR_ROWS;
  if (down === 0) return [];
  const acrossOf = (half: number): number[] => Array.from({ length: half * 2 }, (_, column) => x - half + column);
  const isDarkRow = (out: number): boolean => acrossOf(halfWidth).every((across) => Math.max(...colorAt(across, doorwayRow(y, down, out))) < DARKEST_FLOOR);
  const rows = Array.from({ length: end - from }, (_, row) => from + row), last = rows.find((out) => out > threshold && isDarkRow(out)) ?? end;
  const halfAt = (out: number): number => (out > threshold ? wide : halfWidth - Number(out < widens));
  return rows.filter((out) => out < last).flatMap((out) => acrossOf(halfAt(out)).map((across) => doorwayRow(y, down, out) * ROOM_SIDE + across));
};

const levelDoorways = (base: GroundBase, lights: readonly RoomLight[], colorAt: ColorAt): GroundBase => {
  const doors = lights.filter(({ kind }) => kind === 'door');
  if (doors.length === 0) return base;
  const heights = base.heights.slice(), plan = base.plan.slice(), normalX = base.normalX.slice(), normalY = base.normalY.slice();
  for (const pixel of doors.flatMap((door) => doorwayGround(door, colorAt))) for (const values of [heights, plan, normalX, normalY]) values[pixel] = 0;
  return { ...base, heights, plan, normalX, normalY };
};

export { levelDoorways };
