/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { emptyDraft } from './empty-draft';
import { hangBridges } from './hang-bridges';
import { TINT_CHANNELS } from './height-scene.constants';
import type { GroundScreen, SceneDraft } from './height-scene.type';
import { markSky } from './mark-sky';
import { markWater } from './mark-water';

const openDraft = (area: AreaPixels, screen: GroundScreen, { skyColors }: ShadowCastingProject): SceneDraft => {
  const draft = emptyDraft(area.width, area.height);
  draft.tint = new Uint8Array(area.width * area.height * TINT_CHANNELS);
  markWater(draft, area);
  hangBridges(draft, screen.bridges ?? []);
  markSky(draft, screen, skyColors, area);
  return draft;
};

export { openDraft };
