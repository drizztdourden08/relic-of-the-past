/* @layer renderer-lib @kind logic */
import { publicAsset } from '../../public-asset/public-asset';
import { tesseraPicture } from './tessera-picture';
import { REAL_BUTTONS } from './tessera-pictures.constants';

const buttonPictureUrl = (assetPath: string): string => {
  const real = REAL_BUTTONS[assetPath];
  return (real ? tesseraPicture(real) : null) ?? publicAsset(assetPath);
};

export { buttonPictureUrl };
