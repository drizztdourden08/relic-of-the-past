/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { claimOutlines } from './claim-outlines';
import type { SceneDraft } from './height-scene.type';
import { releaseGround } from './release-ground';

const cleanEdges = (draft: SceneDraft, area: AreaPixels, { ground }: ShadowCastingProject): void => {
  releaseGround(draft, area, new Set(ground));
  claimOutlines(draft, area);
};

export { cleanEdges };
