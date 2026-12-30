/* @layer renderer-lib @kind logic */
import type { InputIconPicture } from '@drizztdourden08/tessera/primitives';
import { publicAsset } from '../../public-asset/public-asset';
import { tesseraPicture } from './tessera-picture';
import { DPAD_FILE, FAMILY_OF_FOLDER } from './tessera-pictures.constants';

const dpadPictureUrl = (assetPath: string): string => {
  const [, folder = '', arm] = DPAD_FILE.exec(assetPath) ?? [];
  const family = FAMILY_OF_FOLDER[folder];
  const picture = { family, name: arm ? `dpad-${arm}` : 'dpad', arm: 'gold' } as InputIconPicture;
  return (family ? tesseraPicture(picture) : null) ?? publicAsset(assetPath);
};

export { dpadPictureUrl };
