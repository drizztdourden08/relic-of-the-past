/* @layer renderer-lib @kind types */
import type { BuiltLand, LandOrder } from '@rotp/game-core/land-builder';
import type { WorkerAnswer, WorkerSlip } from '../worker-maker';

type LandSlip = WorkerSlip<LandOrder>;
type LandAnswer = WorkerAnswer<BuiltLand>;

export type { LandAnswer, LandSlip };
