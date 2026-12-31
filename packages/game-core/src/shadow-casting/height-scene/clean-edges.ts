/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import { claimEnds } from './claim-ends';
import { claimOutlines } from './claim-outlines';
import { closeCanopy } from './close-canopy';
import type { SceneDraft } from './height-scene.type';
import { releaseBehind } from './release-behind';
import { releaseGround } from './release-ground';
import { releaseRock } from './release-rock';
import { softenLeaves } from './soften-leaves';

const cleanEdges = (draft: SceneDraft, area: AreaPixels, ground: ReadonlySet<number>): void => {
  releaseBehind(draft, area);
  releaseGround(draft, area, ground);
  releaseRock(draft, area);
  claimOutlines(draft, area);
  claimEnds(draft);
  softenLeaves(draft);
  closeCanopy(draft);
};

export { cleanEdges };
