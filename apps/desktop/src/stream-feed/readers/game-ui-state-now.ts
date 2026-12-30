/* @layer renderer-lib @kind logic */
import type { GameUIState } from '@rotp/game-data';
import { useGameUIStore } from '@app/stores/game-ui-store';

const gameUIStateNow = (): GameUIState => {
  const {
    mode, gameMode, hud, inventory, equipment, dungeonProgress, fourSword, goal, text, map, floorIndicator, countdown, saveMenu, hostMenu,
  } = useGameUIStore.getState();
  return {
    mode, gameMode, hud, inventory, equipment, dungeonProgress, fourSword, goal, text, map, floorIndicator, countdown, saveMenu, hostMenu,
  };
};

export { gameUIStateNow };
