/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { sceneInSteps } from '../../shadow-casting/height-scene';
import type { LightScene } from '../../shadow-casting/height-scene';
import { aboveWater } from './above-water';
import type { HeightStep } from './live-water.type';

const heightSteps = ({ area, room, tiles }: CoreLightFrame, project: ShadowCastingProject | null): HeightStep | null => {
  const screen = room ? undefined : project?.screens[area], found = screen?.isFinished ? tiles() : null;
  if (!project || !screen || !found) return null;
  const pixels = readAreaPixels(found);
  const now: { next: (() => LightScene | null) | null; heights: HeightStep | null } = { next: null, heights: null };
  return () => {
    if (now.heights) return now.heights();
    now.next ??= sceneInSteps(project, screen, pixels);
    const scene = now.next();
    if (scene) now.heights = aboveWater(scene, pixels);
    return null;
  };
};

export { heightSteps };
