/* @layer renderer-hud @kind logic */
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';
import { useGameUIStore } from '@app/stores/game-ui-store';

const canOpenQuick = (): boolean => {
  const { mode, inventory } = useGameUIStore.getState();
  if (mode !== 'gameplay' || peekInputManager()?.isPaused()) return false;
  return [...inventory.items, ...inventory.bottles].some((saved) => saved > 0);
};

export { canOpenQuick };
