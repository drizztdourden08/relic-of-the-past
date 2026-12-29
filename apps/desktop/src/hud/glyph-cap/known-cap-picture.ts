/* @layer renderer-lib @kind logic */
import { READY_PICTURES } from './cap-pictures.constants';
import type { CapPicture } from './glyph-cap.type';

const knownCapPicture = (src: string): CapPicture | null | undefined => READY_PICTURES.get(src);

export { knownCapPicture };
