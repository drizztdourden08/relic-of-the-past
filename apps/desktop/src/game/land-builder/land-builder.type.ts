/* @layer renderer-lib @kind types */
import type { BuiltLand, LandOrder } from '@rotp/game-core/land-builder';
import type { ShadowCastingProject } from '@rotp/game-core/shadow-casting-types';

interface LandSlip extends Omit<LandOrder, 'project'> {
  id: number;
  project: ShadowCastingProject | null;
}

interface LandAnswer {
  id: number;
  built: BuiltLand | null;
}

export type { LandAnswer, LandSlip };
