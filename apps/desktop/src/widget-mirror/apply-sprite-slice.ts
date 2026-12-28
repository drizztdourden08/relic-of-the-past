/* @layer renderer-app @kind logic */
import { setSpritesBase, setSpritesRevision } from '@rotp/game-data';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import { registerWidgetGame } from './register-widget-game';
import type { SpriteSlice } from './widget-mirror.type';

const applySpriteSlice = ({ base, romFile, available, revision }: SpriteSlice): void => {
  setSpritesBase(base);
  setSpritesRevision(revision);
  useSpriteAvailabilityStore.setState({ romFile, available, revision });
  registerWidgetGame();
};

export { applySpriteSlice };
