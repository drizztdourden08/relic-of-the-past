/* @layer renderer-lib @kind logic */
import { landMoves, makeLand } from '@rotp/game-core/land-builder';
import type { ShadowCastingProject } from '@rotp/game-core/shadow-casting-types';
import type { LandAnswer, LandSlip } from './land-builder.type';

const now: { project: ShadowCastingProject | null } = { project: null };

addEventListener('message', ({ data: { id, area, tiles, project } }: MessageEvent<LandSlip>) => {
  now.project = project ?? now.project;
  const built = now.project && makeLand({ area, tiles, project: now.project });
  const answer: LandAnswer = { id, built };
  postMessage(answer, { transfer: built ? landMoves(built) : [] });
});
