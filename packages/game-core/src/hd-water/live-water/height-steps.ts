/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { sceneInSteps } from '../../shadow-casting/height-scene';
import type { LightScene } from '../../shadow-casting/height-scene';
import { SURFACE_CHANNELS } from '../../shadow-casting/height-scene/height-scene.constants';
import { HIGHEST } from './live-water.constants';
import type { HeightStep } from './live-water.type';

const aboveWater = ({ surface, width, height }: LightScene, waterLevel: number): Uint8Array =>
  Uint8Array.from({ length: width * height }, (_, cell) => Math.min(HIGHEST, Math.max(0, Math.round((surface[cell * SURFACE_CHANNELS + 1] ?? 0) - waterLevel))));

const heightSteps = ({ area, room, tiles }: CoreLightFrame, project: ShadowCastingProject | null): HeightStep | null => {
  const screen = room ? undefined : project?.screens[area], found = screen?.isFinished ? tiles() : null;
  if (!project || !screen || !found) return null;
  const next = sceneInSteps(project, screen, readAreaPixels(found));
  return () => {
    const scene = next();
    return scene && aboveWater(scene, project.waterLevel);
  };
};

export { heightSteps };
