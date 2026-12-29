/* @layer renderer-app @kind logic */
import { isStandingAttribute } from '@rotp/game-core';
import type { AreaPixels, FoundObject, LightScene } from '@rotp/game-core';
import { LEVEL_EDGE, OPEN_PLACES_SHOWN, SMALLEST_OPEN_TILES, TILE } from './light-editing.constants';
import type { OpenPlace } from './light-editing.type';

const setUpTiles = (area: AreaPixels, objects: readonly FoundObject[]): Uint8Array => {
  const done = new Uint8Array(area.cols * area.rows);
  for (const { object, x, y } of objects) {
    for (const part of object.parts) {
      const right = Math.min(area.width, x + part.x + part.width), bottom = Math.min(area.height, y + part.y + part.height);
      for (let py = Math.max(0, y + part.y); py < bottom; py += TILE) {
        for (let px = Math.max(0, x + part.x); px < right; px += TILE) done[Math.floor(py / TILE) * area.cols + Math.floor(px / TILE)] = 1;
      }
    }
  }
  return done;
};

const isOnSlope = ({ surface, width }: LightScene, area: AreaPixels, cell: number): boolean => {
  const x = (cell % area.cols) * TILE + TILE / 2, y = Math.floor(cell / area.cols) * TILE + TILE / 2;
  const at = (px: number, py: number): number => surface[(Math.min(area.height - 1, py) * width + Math.min(width - 1, px)) * 4 + 1] ?? 0;
  return Math.abs(at(x + TILE, y) - at(Math.max(0, x - TILE), y)) > LEVEL_EDGE || Math.abs(at(x, y + TILE) - at(x, Math.max(0, y - TILE))) > LEVEL_EDGE;
};

const openPlaces = (area: AreaPixels, objects: readonly FoundObject[], scene: LightScene): OpenPlace[] => {
  const done = setUpTiles(area, objects);
  const isOpen = (cell: number): boolean => done[cell] === 0 && isStandingAttribute(area.attributes[cell] ?? 0) && !isOnSlope(scene, area, cell);
  const places: OpenPlace[] = [];
  for (let first = 0; first < done.length; first += 1) {
    if (!isOpen(first)) continue;
    const waiting = [first];
    let left = area.cols, right = 0, top = area.rows, bottom = 0, size = 0;
    for (let cell = waiting.pop(); cell !== undefined; cell = waiting.pop()) {
      if (!isOpen(cell)) continue;
      done[cell] = 1;
      size += 1;
      const col = cell % area.cols, row = Math.floor(cell / area.cols);
      left = Math.min(left, col); right = Math.max(right, col); top = Math.min(top, row); bottom = Math.max(bottom, row);
      if (col > 0) waiting.push(cell - 1);
      if (col < area.cols - 1) waiting.push(cell + 1);
      if (row > 0) waiting.push(cell - area.cols);
      if (row < area.rows - 1) waiting.push(cell + area.cols);
    }
    if (size >= SMALLEST_OPEN_TILES) {
      places.push({ key: `${String(left)},${String(top)}`, x: left * TILE, y: top * TILE, width: (right - left + 1) * TILE, height: (bottom - top + 1) * TILE });
    }
  }
  return places.slice(0, OPEN_PLACES_SHOWN);
};

export { openPlaces };
