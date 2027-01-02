/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import type { ObjectWork } from './height-scene.type';
import { openDraft } from './open-draft';
import { screenGround } from './screen-ground';
import { screenObjects } from './screen-objects';

const startObjects = (project: ShadowCastingProject, screen: ScreenShadowData, area: AreaPixels): ObjectWork => ({
  draft: openDraft(area, screen, project), objects: screenObjects(project, screen, area), ground: screenGround(project, screen), done: 0,
});

export { startObjects };
