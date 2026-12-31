/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import type { GroundBase } from '../height-scene';
import { doorwayLevel } from './doorway-level';
import { doorwayRow } from './doorway-row';
import { DARKEST_FLOOR, DOOR_OPENING, DOOR_ROWS, ROOM_SIDE, WAYS } from './room-scene.constants';
import type { ColorAt, RoomLevels } from './room-scene.type';

const doorwayGround = ({ x, y, faces }: RoomLight, colorAt: ColorAt): number[] => {
  const [, down] = WAYS.get(faces) ?? [0, 0], { halfWidth, from } = DOOR_OPENING, { widens, threshold, end, wide } = DOOR_ROWS;
  if (down === 0) return [];
  const acrossOf = (half: number): number[] => Array.from({ length: half * 2 }, (_, column) => x - half + column);
  const isDarkRow = (out: number): boolean => acrossOf(halfWidth).every((across) => Math.max(...colorAt(across, doorwayRow(y, down, out))) < DARKEST_FLOOR);
  const rows = Array.from({ length: end - from }, (_, row) => from + row), last = rows.find((out) => out > threshold && isDarkRow(out)) ?? end;
  const halfAt = (out: number): number => (out > threshold ? wide : halfWidth - Number(out < widens));
  return rows.filter((out) => out < last).flatMap((out) => acrossOf(halfAt(out)).map((across) => doorwayRow(y, down, out) * ROOM_SIDE + across));
};

const levelDoorways = (base: GroundBase, levels: RoomLevels, { lights, colorAt }: { lights: readonly RoomLight[]; colorAt: ColorAt }): GroundBase => {
  const doors = lights.filter(({ kind }) => kind === 'door');
  if (doors.length === 0) return base;
  const heights = base.heights.slice(), plan = base.plan.slice(), normalX = base.normalX.slice(), normalY = base.normalY.slice(), faces = base.faces?.slice() ?? null;
  for (const door of doors) {
    const level = doorwayLevel(door, levels);
    for (const pixel of doorwayGround(door, colorAt)) {
      for (const values of [heights, plan]) values[pixel] = level;
      for (const values of [normalX, normalY, faces]) values?.fill(0, pixel, pixel + 1);
    }
  }
  return { ...base, heights, plan, normalX, normalY, faces };
};

export { levelDoorways };
