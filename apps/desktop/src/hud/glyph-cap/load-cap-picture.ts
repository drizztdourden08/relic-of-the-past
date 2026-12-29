/* @layer renderer-lib @kind logic */
import { READY_PICTURES } from './cap-pictures.constants';
import type { CapPicture } from './glyph-cap.type';
import { loadImage } from './load-image';
import { probePicture } from './probe-picture';

const underway = new Map<string, Promise<CapPicture | null>>();

const read = async (src: string, isOurs: boolean): Promise<CapPicture | null> => {
  try {
    return probePicture(src, await loadImage(src), isOurs);
  } catch {
    return null;
  }
};

const loadCapPicture = (src: string, isOurs: boolean): Promise<CapPicture | null> => {
  const started = underway.get(src) ?? read(src, isOurs).then((picture) => {
    READY_PICTURES.set(src, picture);
    return picture;
  });
  underway.set(src, started);
  return started;
};

export { loadCapPicture };
