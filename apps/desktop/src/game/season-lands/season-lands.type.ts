/* @layer renderer-lib @kind types */
import type { SeasonLand, SeasonOrder } from '@rotp/game-core/season-land';

interface SeasonSlip extends SeasonOrder {
  id: number;
}

interface SeasonAnswer {
  id: number;
  land: SeasonLand;
}

export type { SeasonAnswer, SeasonSlip };
