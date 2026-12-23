/* @layer shared-storage @kind logic */
import { PICTURE_SIGNATURES } from './picture-extension.constants';

const pictureExtension = (data: Uint8Array): string | null =>
  PICTURE_SIGNATURES.find(({ marks }) =>
    marks.every(({ at, bytes }) => bytes.every((byte, offset) => data[at + offset] === byte)))?.ext ?? null;

export { pictureExtension };
