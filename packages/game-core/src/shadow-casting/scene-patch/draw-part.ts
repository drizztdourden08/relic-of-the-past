/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import { areaColors, TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { drawnWork, packScene } from '../height-scene';
import type { GroundBase } from '../height-scene';
import { cutValues } from './cut-values';
import { inPixels } from './in-pixels';
import type { DrawnPart, PatchPlan, TileBox } from './scene-patch.type';

const cutArea = ({ cols, width, entries, hashes, attributes, isInk, palette, laid, behind }: AreaPixels, crop: TileBox): AreaPixels => {
  const across = crop.right - crop.left, down = crop.bottom - crop.top;
  return {
    cols: across, rows: down, width: across * TILE_PX, height: down * TILE_PX, isInk, palette,
    entries: cutValues(entries, width, inPixels(crop, TILE_PX)), laid: cutValues(laid, width, inPixels(crop, TILE_PX)), hashes: cutValues(hashes, cols, crop), attributes: cutValues(attributes, cols, crop),
    behind: behind && cutValues(behind, width, inPixels(crop, TILE_PX)),
  };
};

const cutBase = ({ heights, plan, faces, normalX, normalY }: GroundBase, width: number, crop: TileBox): GroundBase => {
  const cut = (values: Float32Array): Float32Array => cutValues(values, width, inPixels(crop, TILE_PX));
  return { tiles: [], heights: cut(heights), plan: cut(plan), faces: faces && cut(faces), normalX: cut(normalX), normalY: cut(normalY) };
};

const drawPart = ({ project, screen, area, base }: { project: ShadowCastingProject; screen: ScreenShadowData; area: AreaPixels; base: GroundBase }, { crop, objects }: PatchPlan): DrawnPart => {
  const part = cutArea(area, crop), under = cutBase(base, area.width, crop);
  const moved = objects.map((found) => ({ ...found, x: found.x - crop.left * TILE_PX, y: found.y - crop.top * TILE_PX }));
  const draft = drawnWork(project, screen, part, moved);
  return { draft, base: under, scene: { ...packScene(draft, under, []), land: areaColors(part, part.palette) } };
};

export { drawPart };
