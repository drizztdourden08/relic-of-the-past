/* @layer bridge-wasm @kind logic */
import { groundLevelsOf } from '@rotp/game-data/light-data';
import type { ScreenShadowData } from '../../shadow-casting-types';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import { skyCells } from '../../shadow-casting/height-scene';
import { ladderCells } from './ladder-cells';
import { AIR, GORGE } from './snow-land.constants';

const noGround = (screen: ScreenShadowData, { cols, rows, attributes }: Pick<AreaPixels, 'cols' | 'rows' | 'attributes'>): Uint8Array => {
  const levels = groundLevelsOf(screen.screenId)?.cells ?? [], sky = skyCells(screen, cols, rows), isMountain = GORGE.areas.has(screen.screenId);
  const isGorge = (cell: number): boolean => {
    const level = levels[cell];
    return isMountain && typeof level === 'number' && level < GORGE.below;
  };
  const around = (cell: number, reach: number): number[] => {
    const col = cell % cols, row = Math.floor(cell / cols), found: number[] = [];
    for (let y = Math.max(0, row - reach); y <= Math.min(rows - 1, row + reach); y += 1) for (let x = Math.max(0, col - reach); x <= Math.min(cols - 1, col + reach); x += 1) found.push(y * cols + x);
    return found;
  };
  const wallOf = (cell: number): number => {
    if (isMountain && around(cell, GORGE.foot).some(isGorge)) return typeof levels[cell] === 'number' ? AIR.face : AIR.foot;
    return levels[cell] === 'cliff' && around(cell, 1).every((near) => levels[near] === 'cliff') ? AIR.face : AIR.none;
  };
  const air = Uint8Array.from({ length: cols * rows }, (_, cell) => {
    if (isGorge(cell)) return AIR.gorge;
    return sky?.[cell] ? AIR.sky : wallOf(cell);
  });
  ladderCells(air, attributes, cols, levels);
  return air;
};

export { noGround };
