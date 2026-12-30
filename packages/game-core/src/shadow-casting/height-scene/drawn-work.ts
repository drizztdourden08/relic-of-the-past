/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import { cleanEdges } from './clean-edges';
import { drawMoreObjects } from './draw-more-objects';
import { emptyDraft } from './empty-draft';
import { TINT_CHANNELS } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';
import { markWater } from './mark-water';
import { screenGround } from './screen-ground';

const drawnWork = (project: ShadowCastingProject, screen: ScreenShadowData, area: AreaPixels, objects: FoundObject[]): SceneDraft => {
  const draft = emptyDraft(area.width, area.height), ground = screenGround(project, screen);
  draft.tint = new Uint8Array(area.width * area.height * TINT_CHANNELS);
  markWater(draft, area);
  drawMoreObjects({ draft, objects, ground, done: 0 }, area, objects.length);
  cleanEdges(draft, area, ground);
  return draft;
};

export { drawnWork };
