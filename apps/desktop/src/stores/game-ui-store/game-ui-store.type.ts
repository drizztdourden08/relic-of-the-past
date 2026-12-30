/* @layer renderer-stores @kind types */
import type { GameUIState } from '@rotp/game-data';

interface GameUIStore extends GameUIState {
  magicKnown: boolean;
  _setState: (state: GameUIState) => void;
}

type MagicBefore = Pick<GameUIStore, 'hud' | 'magicKnown'>;

export type { GameUIStore, MagicBefore };
