/* @layer bridge-wasm @kind logic */
import { fluidNow } from '../fluid-now';
import { WHOLE_VIEW } from './places.constants';
import type { PictureNow } from './places.type';

const notePicture = ({ parts, shown, flightAt, isCovered }: PictureNow): boolean => {
  Object.assign(fluidNow, { parts, isCovered, lands: [], zoom: shown > 0 ? WHOLE_VIEW / shown : null });
  return shown > 0 && flightAt === 0;
};

export { notePicture };
