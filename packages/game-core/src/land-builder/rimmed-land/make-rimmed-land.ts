/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { areaColors, readAreaPixels, TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import {
  cleanEdges, cliffSteps, drawMoreObjects, emptyDraft, flatDecks, groundHeights, hangBridges, markSky, markWater, packScene, sceneLamps, sceneMemory, screenGround, tileLevels, TINT_CHANNELS, withSlopes,
} from '../../shadow-casting/height-scene';
import type { GroundBase, GroundScreen, LightScene, SceneDraft } from '../../shadow-casting/height-scene';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { lightSpots, sceneWindows } from '../../shadow-casting/windows';
import type { LandOrder } from '../land-builder.type';
import { croppedBase } from './cropped-base';
import { croppedScene } from './cropped-scene';
import { RIM_TILES } from './rimmed-land.constants';
import type { LandPart } from './rimmed-land.type';
import { rimLook } from './rim-look';
import { rimmedObjects } from './rimmed-objects';
import { rimmedPixels } from './rimmed-pixels';
import { rimmedScreen } from './rimmed-screen';

const RIM_PX = RIM_TILES * TILE_PX;

const landParts = ({ area, project, tiles, beside = [] }: LandOrder): readonly [LandPart, ...LandPart[]] | null => {
  const [homeX, homeY] = areaHome(area), screen = project.screens[area];
  const parts = beside.flatMap((next): LandPart[] => {
    const [x, y] = areaHome(next.area), own = project.screens[next.area];
    return own ? [{ area: next.area, screen: own, pixels: readAreaPixels(next.tiles), across: (x - homeX) / TILE_PX, down: (y - homeY) / TILE_PX }] : [];
  });
  return screen ? [{ area, screen, pixels: readAreaPixels(tiles), across: 0, down: 0 }, ...parts] : null;
};

const groundOf = (area: AreaPixels, screen: GroundScreen, { waterLevel, ground }: ShadowCastingProject): GroundBase => {
  const tiles = tileLevels(area, screen, waterLevel);
  let made = cliffSteps(area, withSlopes(area, tiles, groundHeights(area, tiles)), new Set(ground))();
  while (typeof made === 'function') made = made();
  return flatDecks(made, screen.bridges ?? [], area);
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
  const [{ screen, pixels }] = parts, look = rimLook(parts), area = rimmedPixels(parts[0], look), wide = rimmedScreen(parts, look);
  const base = groundOf(area, wide, project), draft = openDraft(area, wide, project), objects = rimmedObjects(project, parts, area), ground = screenGround(project, screen);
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
