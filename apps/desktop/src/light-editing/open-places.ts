/* @layer renderer-app @kind logic */
import { isStandingAttribute } from '@rotp/game-core';
import type { AreaPixels, FoundObject, LightScene } from '@rotp/game-core';
import { connectedCells } from './connected-cells';
import { isOnSlope } from './is-on-slope';
import { OPEN_PLACES_SHOWN, SMALLEST_OPEN_TILES, TILE } from './light-editing.constants';
import type { OpenPlace } from './light-editing.type';
import { setUpTiles } from './set-up-tiles';

const placeAround = (cells: ReadonlySet<number>, cols: number): OpenPlace => {
  const across = [...cells].map((cell) => cell % cols), down = [...cells].map((cell) => Math.floor(cell / cols));
  const left = Math.min(...across), top = Math.min(...down);
  return {
    key: `${String(left)},${String(top)}`, x: left * TILE, y: top * TILE,
    width: (Math.max(...across) - left + 1) * TILE, height: (Math.max(...down) - top + 1) * TILE,
  };
};

const openPlaces = (area: AreaPixels, objects: readonly FoundObject[], scene: LightScene): OpenPlace[] => {
  const done = setUpTiles(area, objects);
  const isOpen = (cell: number): boolean =>
    !done.has(cell) && isStandingAttribute(area.attributes[cell] ?? 0) && !isOnSlope(scene, area, cell);
  const places: OpenPlace[] = [];
  for (let cell = 0; cell < area.cols * area.rows && places.length < OPEN_PLACES_SHOWN; cell += 1) {
    const cells = connectedCells(cell, area, isOpen);
    for (const seen of cells) done.add(seen);
    if (cells.size >= SMALLEST_OPEN_TILES) places.push(placeAround(cells, area.cols));
  }
  return places;
};

export { openPlaces };
