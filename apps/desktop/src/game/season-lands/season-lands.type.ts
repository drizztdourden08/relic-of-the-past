/* @layer renderer-lib @kind types */
import type { SeasonLand, SeasonOrder } from '@rotp/game-core/season-land';

interface SeasonSlip extends Omit<SeasonOrder, 'project'> {
  id: number;
  project: SeasonOrder['project'] | null;
}

interface SeasonAnswer {
  id: number;
  land: SeasonLand | null;
}

export type { SeasonAnswer, SeasonSlip };
