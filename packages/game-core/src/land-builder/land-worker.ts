/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../shadow-casting-types';
import { halvesOf } from '../shadow-casting/height-scene';
import type { LandAnswer, LandSlip } from './land-builder.type';
import { landMoves } from './land-moves';
import { makeLand } from './make-land';

const now: { project: ShadowCastingProject | null } = { project: null };

addEventListener('message', ({ data: { id, area, tiles, beside, project } }: MessageEvent<LandSlip>) => {
  now.project = project ?? now.project;
  const built = now.project && makeLand({ area, tiles, project: now.project, ...(beside ? { beside } : {}) });
  if (built) built.scene.halves = halvesOf(built.scene);
  const answer: LandAnswer = { id, built };
  postMessage(answer, { transfer: built ? landMoves(built) : [] });
});
