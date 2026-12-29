/* @layer renderer-app @kind logic */
import { setSpritesBase } from '@rotp/game-data';
import { SPRITES_PATH_PREFIX } from '@rotp/stream-views';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import { installPictureRepair } from '@app/sprites/repair-pictures';
import { capturePicture } from './capture-picture';

const readFilesFromRoot = (): void => {
  const base = document.createElement('base');
  base.href = '/';
  document.head.prepend(base);
};

const preparePage = (): void => {
  readFilesFromRoot();
  installPictureRepair();
  setSpritesBase(SPRITES_PATH_PREFIX);
  useSpriteAvailabilityStore.setState({ available: true });
  useFedCoreStore.getState().take({ captureFrame: capturePicture });
};

export { preparePage };
