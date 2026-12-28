/* @layer renderer-app @kind logic */
import { setSpritesBase } from '@rotp/game-data';
import { SPRITES_PATH_PREFIX } from '@rotp/stream-views';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';

const preparePage = (): void => {
  setSpritesBase(SPRITES_PATH_PREFIX);
  useSpriteAvailabilityStore.setState({ available: true });
};

export { preparePage };
