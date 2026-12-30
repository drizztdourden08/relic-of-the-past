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
  const now: { next: (() => LightScene | null) | null; scene: LightScene | null } = { next: null, scene: null };
  return () => {
    if (now.scene) return aboveWater(now.scene, pixels);
    if (now.next) now.scene = now.next();
    else now.next = sceneInSteps(project, screen, pixels);
    return null;
  };
};

export { heightSteps };
