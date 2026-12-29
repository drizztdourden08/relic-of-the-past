/* @layer renderer-lib @kind logic */
import { READY_PICTURES } from './arm-pictures.constants';
import type { ArmPicture } from './dpad-picture.type';

const knownArmPicture = (src: string): ArmPicture | null | undefined => READY_PICTURES.get(src);

export { knownArmPicture };
