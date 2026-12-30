/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { sceneInSteps } from '../../shadow-casting/height-scene';
import type { LightScene } from '../../shadow-casting/height-scene';
import { SURFACE_CHANNELS } from '../../shadow-casting/height-scene/height-scene.constants';
import { HIGHEST } from './live-water.constants';
import type { HeightStep } from './live-water.type';

const aboveWater = ({ surface, width, height }: LightScene, waterLevel: number): Uint8Array => {
  const heights = new Uint8Array(width * height);
  for (let cell = 0, at = 1; cell < heights.length; cell += 1, at += SURFACE_CHANNELS) {
    heights[cell] = Math.min(HIGHEST, Math.max(0, (surface[at] ?? 0) - waterLevel + 0.5));
  }
  return heights;
};

const heightSteps = ({ area, room, tiles }: CoreLightFrame, project: ShadowCastingProject | null): HeightStep | null => {
  const screen = room ? undefined : project?.screens[area], found = screen?.isFinished ? tiles() : null;
  if (!project || !screen || !found) return null;
  const now: { next: (() => LightScene | null) | null; scene: LightScene | null } = { next: null, scene: null };
  return () => {
    if (now.scene) return aboveWater(now.scene, project.waterLevel);
    if (now.next) now.scene = now.next();
    else now.next = sceneInSteps(project, screen, readAreaPixels(found));
    return null;
  };
};

export { heightSteps };
