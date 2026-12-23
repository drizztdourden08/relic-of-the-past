/* @layer bridge-wasm @kind logic */
import type { GameUIState } from '@rotp/game-data';

const isFreshGame = (state: GameUIState | null): boolean =>
  state?.mode === 'gameplay' && state.saveMenu.progressIndicator === 0;

export { isFreshGame };
