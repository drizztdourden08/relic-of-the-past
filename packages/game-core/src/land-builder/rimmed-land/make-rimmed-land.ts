/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { areaColors } from '../../shadow-casting/area-tiles';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import {
  cleanEdges, cliffSteps, drawMoreObjects, emptyDraft, flatDecks, groundHeights, hangBridges, layStairs, markSky, markWater, packScene, sceneLamps, sceneMemory, screenGround, tileLevels, TINT_CHANNELS, withSlopes,
} from '../../shadow-casting/height-scene';
import type { GroundBase, GroundScreen, LightScene, SceneDraft } from '../../shadow-casting/height-scene';
import { lightSpots, sceneWindows } from '../../shadow-casting/windows';
import type { LandOrder } from '../land-builder.type';
import { liftGround } from '../level-slope';
import { croppedBase } from './cropped-base';
import { croppedScene } from './cropped-scene';
import { RIM_PX } from './rimmed-land.constants';
import { landParts } from './land-parts';
import { meetBorders } from './meet-borders';
import { rimLook } from './rim-look';
import { rimmedGrid } from './rimmed-grid';
import { rimmedObjects } from './rimmed-objects';
import { rimmedPixels } from './rimmed-pixels';
import { rimmedScreen } from './rimmed-screen';

const groundOf = (area: AreaPixels, screen: GroundScreen, { waterLevel, ground }: ShadowCastingProject): GroundBase => {
  const tiles = tileLevels(area, screen, waterLevel);
  let made = cliffSteps(area, withSlopes(area, tiles, groundHeights(area, tiles)), new Set(ground))();
  while (typeof made === 'function') made = made();
  return layStairs(flatDecks(made, screen.bridges ?? [], area), screen.stairs ?? [], area);
};

const openDraft = (area: AreaPixels, screen: GroundScreen, { skyColors }: ShadowCastingProject): SceneDraft => {
  const draft = emptyDraft(area.width, area.height);
  draft.tint = new Uint8Array(area.width * area.height * TINT_CHANNELS);
  markWater(draft, area);
  hangBridges(draft, screen.bridges ?? []);
  markSky(draft, screen, skyColors, area);
  return draft;
};

const makeRimmedLand = (order: LandOrder): { scene: LightScene; pixels: AreaPixels } | null => {
  const { project } = order, parts = landParts(order);
  if (!parts) return null;
  const [{ screen, pixels }] = parts, look = rimLook(parts), area = rimmedPixels(parts[0], look), grid = rimmedGrid(parts, look), wide = rimmedScreen(parts, grid);
  const ownBase = groundOf(area, wide, project), base = grid ? meetBorders(liftGround(ownBase, grid), grid) : ownBase, draft = openDraft(area, wide, project), objects = rimmedObjects(project, parts, area), ground = screenGround(project, screen);
  drawMoreObjects({ draft, objects: objects.map((found) => ({ ...found, x: found.x + RIM_PX, y: found.y + RIM_PX })), ground, done: 0 }, area, objects.length);
  cleanEdges(draft, area, ground);
  const own = objects.filter(({ x, y }) => x > -RIM_PX && y > -RIM_PX), spots = lightSpots(screen.screenId, own, pixels);
  const lamps = sceneLamps(own, screen, spots).filter(({ x, y }) => x >= 0 && y >= 0 && x < pixels.width && y < pixels.height);
  const packed = packScene(draft, base, lamps.map((lamp) => ({ ...lamp, x: lamp.x + RIM_PX, y: lamp.y + RIM_PX, ...(lamp.top === undefined ? {} : { top: lamp.top + RIM_PX }) })));
  const scene = { ...croppedScene(packed, pixels.width), land: areaColors(pixels, pixels.palette), panes: sceneWindows(spots) };
  sceneMemory.set(scene, { isRimmed: true, objects: own, base: croppedBase(base, area.width, pixels.width), lamps });
  return { scene, pixels };
};

export { makeRimmedLand };
