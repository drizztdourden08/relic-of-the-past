/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { TILE_PX } from '../area-tiles';
import type { SceneWindow } from '../height-scene';
import { doorwayWidth } from './doorway-width';
import { DAYLIGHT_SHARES, DEEPEST_WINDOW, PANE_GAIN, ROOM_TILES, WAYS, WHITE } from './room-scene.constants';
import type { GlassPixel, RoomLevels } from './room-scene.type';

const colorOfGlass = (pixels: readonly GlassPixel[]): SceneWindow['color'] => {
  const mean = (channel: 0 | 1 | 2): number => pixels.reduce((sum, { color }) => sum + color[channel], 0) / Math.max(1, pixels.length);
  return pixels.length > 0 ? [mean(0) / 255, mean(1) / 255, mean(2) / 255] : WHITE;
};

const gainOf = (pixels: readonly GlassPixel[]): number => {
  const xs = pixels.map(({ x }) => x), ys = pixels.map(({ y }) => y);
  const box = (Math.max(...xs) - Math.min(...xs) + 1) * (Math.max(...ys) - Math.min(...ys) + 1);
  return pixels.length > 0 ? Math.min(PANE_GAIN.most, Math.max(1, (PANE_GAIN.goal * box) / pixels.length)) : 1;
};

const roomWindows = (lights: readonly RoomLight[], { isWall }: RoomLevels, pixelsOf: (light: RoomLight) => readonly GlassPixel[]): SceneWindow[] => lights.flatMap((light) => {
  const share = DAYLIGHT_SHARES.get(light.kind), faces = WAYS.get(light.faces);
  if (share === undefined || !faces) return [];
  const [across, down] = faces, { x, y, drawing } = light, pixels = pixelsOf(light), hasGlass = pixels.length > 0 && light.kind !== 'door';
  const isWallAt = (away: number): boolean =>
    isWall[Math.floor((y + down * away) / TILE_PX) * ROOM_TILES + Math.floor((x + across * away) / TILE_PX)] === 1;
  let away = 0;
  while (away < DEEPEST_WINDOW && isWallAt(away)) away += 1;
  const foot = x * across + y * down + away;
  return [{
    x, y, faces, foot, halfWidth: (across === 0 ? drawing.width : drawing.height) / 2, doorway: doorwayWidth(light, pixels), hasGlass, gain: hasGlass ? gainOf(pixels) : 1,
    color: hasGlass ? colorOfGlass(pixels) : WHITE, share,
  }];
});

export { roomWindows };
