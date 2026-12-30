/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../../shadow-casting/height-scene';
import { MARK_CHANNELS } from '../../shadow-casting/height-scene/height-scene.constants';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { blurCells } from './blur-cells';
import { crownCells } from './crown-cells';
import { CROWN_CELL, CROWN_CHANNELS, NEAR_CELLS, WIDE_CELLS } from './woods.constants';
import type { Crowns } from './woods.type';

const crownsOf = (scene: LightScene, area: number): Crowns => {
  const { width, height, marks } = scene, cols = Math.ceil(width / CROWN_CELL), rows = Math.ceil(height / CROWN_CELL);
  const share = crownCells(scene, cols, rows), wide = blurCells(share, cols, WIDE_CELLS), near = blurCells(share, cols, NEAR_CELLS);
  const cover = new Uint8Array(cols * rows * CROWN_CHANNELS), treetops = new Uint8Array(width * height);
  for (let cell = 0; cell < share.length; cell += 1) {
    cover[cell * CROWN_CHANNELS] = (wide[cell] ?? 0) * 255;
    cover[cell * CROWN_CHANNELS + 1] = (near[cell] ?? 0) * 255;
  }
  for (let at = 0; at < treetops.length; at += 1) treetops[at] = marks[at * MARK_CHANNELS] ?? 0;
  return { cols, rows, size: [width, height], home: areaHome(area), cover, treetops };
};

export { crownsOf };
