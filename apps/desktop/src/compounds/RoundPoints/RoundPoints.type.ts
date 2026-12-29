/* @layer renderer-components @kind types */
import type { HideGame } from '@rotp/play-modes';

interface RoundPointsProps {
  game: HideGame;
  me: string;
  ready: readonly string[];
}

interface PointsRow {
  player: string;
  place: number;
  points: number;
  gained: number | null;
  found: string | null;
  isHider: boolean;
}

export type { PointsRow, RoundPointsProps };
