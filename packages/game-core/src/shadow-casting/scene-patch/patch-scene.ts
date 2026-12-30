/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { MARK_CHANNELS, sceneMemory, screenObjects, unchangedBase } from '../height-scene';
import type { LightScene } from '../height-scene';
import { inPixels, pasteValues } from './cut-values';
import { drawPart } from './draw-part';
import { patchLights } from './patch-lights';
import { planPatch } from './plan-patch';
import { SKY_CHANNEL } from './scene-patch.constants';
import type { PatchInput, PatchPlan, ScenePatch, TileBox } from './scene-patch.type';
import { isMeeting } from './tile-box';

const VALUES = ['surface', 'plan', 'marks', 'tint', 'land'] as const;

const hasSky = ({ marks, width }: LightScene, crop: TileBox): boolean => {
  const { left, top, right, bottom } = inPixels(crop, TILE_PX);
  for (let y = top; y < bottom; y += 1) for (let x = left; x < right; x += 1) if ((marks[(y * width + x) * MARK_CHANNELS + SKY_CHANNEL] ?? 0) > 0) return true;
  return false;
};

const pasteScene = (scene: LightScene, part: LightScene, { inner, crop }: PatchPlan): void => {
  const boxes = { cols: scene.width, box: inPixels(crop, TILE_PX), inner: inPixels(inner, TILE_PX) };
  for (const name of VALUES) {
    const to = scene[name], from = part[name];
    if (to && from) pasteValues(to, from, { ...boxes, channels: from.length / (part.width * part.height) });
  }
};

const patchScene = ({ project, screen, scene, area, changed }: PatchInput): ScenePatch | null => {
  const built = sceneMemory.get(scene);
  if (!built || changed.length === 0 || unchangedBase(area, screen, project) !== built.base) return null;
  const objects = screenObjects(project, screen, area), plan = planPatch(area, changed, built.objects, objects);
  const hasBridge = (crop: TileBox): boolean => (screen.bridges ?? []).some(({ x, y, width, height }) => isMeeting(crop, { left: x, top: y, right: x + width, bottom: y + height }));
  if (!plan || hasBridge(plan.crop) || hasSky(scene, plan.crop)) return null;
  const part = drawPart({ project, screen, area, base: built.base }, plan);
  const { raw, lamps, panes } = patchLights({ ...built, scene }, { screen, area, objects }, part, plan);
  pasteScene(scene, part.scene, plan);
  const next = { ...scene, lamps, panes, highest: Math.max(scene.highest, part.scene.highest) };
  sceneMemory.set(next, { objects, base: built.base, lamps: raw });
  return { scene: next, box: plan.inner };
};

export { patchScene };
