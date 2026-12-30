/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { emptyDraft } from './empty-draft';
import { TINT_CHANNELS } from './height-scene.constants';
import { hangBridges } from './hang-bridges';
import type { ObjectWork } from './height-scene.type';
import { markSky } from './mark-sky';
import { screenGround } from './screen-ground';
import { markWater } from './mark-water';
import { screenObjects } from './screen-objects';

const startObjects = (project: ShadowCastingProject, screen: ScreenShadowData, area: AreaPixels): ObjectWork => {
  const draft = emptyDraft(area.width, area.height);
  draft.tint = new Uint8Array(area.width * area.height * TINT_CHANNELS);
  markWater(draft, area);
  hangBridges(draft, screen.bridges ?? []);
  markSky(draft, screen, project.skyColors, area);
  return { draft, objects: screenObjects(project, screen, area), ground: screenGround(project, screen), done: 0 };
};

export { startObjects };
