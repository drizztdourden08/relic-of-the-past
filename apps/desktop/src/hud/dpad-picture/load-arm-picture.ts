/* @layer renderer-lib @kind logic */
import { READY_PICTURES } from './arm-pictures.constants';
import type { ArmPicture } from './dpad-picture.type';
import { loadImage } from './load-image';
import { probePicture } from './probe-picture';

const underway = new Map<string, Promise<ArmPicture | null>>();

const read = async (src: string): Promise<ArmPicture | null> => {
  try {
    return probePicture(src, await loadImage(src));
  } catch {
    return null;
  }
};

const loadArmPicture = (src: string): Promise<ArmPicture | null> => {
  const started = underway.get(src) ?? read(src).then((picture) => {
    READY_PICTURES.set(src, picture);
    return picture;
  });
  underway.set(src, started);
  return started;
};

export { loadArmPicture };
