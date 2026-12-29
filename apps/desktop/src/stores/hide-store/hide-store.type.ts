/* @layer renderer-stores @kind types */
import type { ClueValues, DrawnPiece, HideGame, HideTable, HidingFault, Warmth } from '@rotp/play-modes';
import type { RoundStart } from '@app/game/prepared-round';

type RoundProblem = Extract<RoundStart, { ok: false }>['failure'];

interface HideStore {
  me: string | null;
  isIn: boolean;
  table: HideTable | null;
  game: HideGame | null;
  piece: DrawnPiece | null;
  clues: ClueValues;
  warmth: Warmth;
  revealed: string | null;
  fault: HidingFault | null;
  putBack: number;
  close: number;
  problem: RoundProblem | null;
  isLoading: boolean;
}

export type { HideStore, RoundProblem };
