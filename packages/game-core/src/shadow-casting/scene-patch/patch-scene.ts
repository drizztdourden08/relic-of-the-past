/* @layer bridge-wasm @kind logic */
import { isCliffAttribute, TILE_PX } from '../area-tiles';
import { MARK_CHANNELS, sceneMemory, screenObjects, unchangedBase } from '../height-scene';
import type { BuiltFrom, LightScene } from '../height-scene';
import { drawPart } from './draw-part';
import { inPixels } from './in-pixels';
import { isMeeting } from './is-meeting';
import { objectBox } from './object-box';
import { pasteValues } from './paste-values';
import { patchLights } from './patch-lights';
import { planPatch } from './plan-patch';
import { PATCHED_VALUES, SKY_CHANNEL } from './scene-patch.constants';
import type { PatchInput, PatchPlan, ScenePatch, TileBox } from './scene-patch.type';

const SMALL_EDIT_CELLS = 4;

const hasSky = ({ marks, width }: LightScene, crop: TileBox): boolean => {
  const { left, top, right, bottom } = inPixels(crop, TILE_PX);
  for (let y = top; y < bottom; y += 1) for (let x = left; x < right; x += 1) if ((marks[(y * width + x) * MARK_CHANNELS + SKY_CHANNEL] ?? 0) > 0) return true;
  return false;
};

const pasteScene = (scene: LightScene, part: LightScene, { inner, crop }: PatchPlan): void => {
  const boxes = { cols: scene.width, box: inPixels(crop, TILE_PX), inner: inPixels(inner, TILE_PX) };
  for (const name of PATCHED_VALUES) {
    const to = scene[name], from = part[name];
    if (to && from) pasteValues(to, from, { ...boxes, channels: from.length / (part.width * part.height) });
  }
};

const keepsGround = ({ isRimmed, base }: BuiltFrom, { project, screen, area, changed }: Omit<PatchInput, 'scene'>): boolean =>
  (isRimmed ? changed.every((cell) => typeof base.tiles[cell] === 'number' && !isCliffAttribute(area.attributes[cell] ?? 0)) : unchangedBase(area, screen, project) === base);

const patchScene = ({ project, screen, scene, area, changed }: PatchInput): ScenePatch | null => {
  const built = sceneMemory.get(scene);
  if (!built || changed.length === 0 || !keepsGround(built, { project, screen, area, changed })) return null;
  const local = built.isRimmed && changed.length <= SMALL_EDIT_CELLS;
  let objects = screenObjects(project, screen, area, local ? changed : undefined);
  if (built.isRimmed) {
    const cells = changed.map((cell) => ({ left: cell % area.cols, top: Math.floor(cell / area.cols) }));
    const touched = (found: typeof objects[number]): boolean => {
      const box = objectBox(found);
      return cells.some(({ left, top }) => left >= box.left && left < box.right && top >= box.top && top < box.bottom);
    };
    if (cells.some(({ left, top }) => left === 0 || top === 0 || left === area.cols - 1 || top === area.rows - 1)) return null;
    if (built.objects.some((found) => touched(found) && (found.isCovered === true || found.x < 0 || found.y < 0 ||
      found.x + found.object.cols * TILE_PX > area.width || found.y + found.object.rows * TILE_PX > area.height))) return null;
    const foot = ({ y, object }: typeof objects[number]): number => y + object.rows * TILE_PX;
    objects = [...built.objects.filter((found) => !touched(found)), ...objects.filter(touched)].sort((a, b) => foot(a) - foot(b));
  }
  const plan = planPatch(area, changed, built.objects, objects);
  const hasBridge = (crop: TileBox): boolean => (screen.bridges ?? []).some(({ x, y, width, height }) => isMeeting(crop, { left: x, top: y, right: x + width, bottom: y + height }));
  if (!plan || hasBridge(plan.crop) || hasSky(scene, plan.crop)) return null;
  const part = drawPart({ project, screen, area, base: built.base }, plan);
  const { raw, lamps, panes } = patchLights({ ...built, scene }, { screen, area, objects }, part, plan);
  pasteScene(scene, part.scene, plan);
  const next = { ...scene, halves: null, lamps, panes, highest: Math.max(scene.highest, part.scene.highest) };
  sceneMemory.set(next, { ...built, objects, lamps: raw });
  return { scene: next, box: plan.inner };
};

export { patchScene };
