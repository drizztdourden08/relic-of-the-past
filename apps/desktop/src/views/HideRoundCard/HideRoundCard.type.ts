/* @layer renderer-components @kind types */
import type { HideGame } from '@rotp/play-modes';

interface RoundCardProps {
  game: HideGame;
  me: string;
}

type CardKind = 'load' | 'wait' | 'result';

export type { CardKind, RoundCardProps };
