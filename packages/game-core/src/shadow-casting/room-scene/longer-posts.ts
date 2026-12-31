/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { correctsSprites } from './corrects-sprites';
import { doorwayRow } from './doorway-row';
import { DARKEST_FLOOR, DOOR_OPENING, DOOR_POSTS, WAYS } from './room-scene.constants';
import type { ColorAt, TilePixel } from './room-scene.type';

const longerPosts = ({ x, y, faces }: RoomLight, colorAt: ColorAt): TilePixel[] => {
  const [, down] = WAYS.get(faces) ?? [0, 0], { halfWidth } = DOOR_OPENING, { foot, lowest, width } = DOOR_POSTS;
  if (down === 0 || !correctsSprites()) return [];
  const isDark = (across: number, out: number): boolean => Math.max(...colorAt(across, doorwayRow(y, down, out))) < DARKEST_FLOOR;
  const columns = Array.from({ length: width }, (_, away) => [x - halfWidth - 1 - away, x + halfWidth + away]).flat();
  return columns.flatMap((across) => {
    const gap = Array.from({ length: lowest - foot }, (_, row) => foot + 1 + row).findIndex((out) => !isDark(across, out));
    if (gap <= 0 || isDark(across, foot)) return [];
    return Array.from({ length: gap + 1 }, (_, row): TilePixel => {
      const from = row === gap ? foot : foot - 1;
      return { x: across, y: doorwayRow(y, down, foot + row), color: [...colorAt(across, doorwayRow(y, down, from))] };
    });
  });
};

export { longerPosts };
