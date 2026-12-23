/* @layer shared-storage @kind constants */
import type { PictureSignature } from './picture-extension.type';

const PICTURE_SIGNATURES: readonly PictureSignature[] = [
  { ext: 'png', marks: [{ at: 0, bytes: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] }] },
  { ext: 'jpg', marks: [{ at: 0, bytes: [0xff, 0xd8, 0xff] }] },
  { ext: 'gif', marks: [{ at: 0, bytes: [0x47, 0x49, 0x46, 0x38] }] },
  { ext: 'webp', marks: [{ at: 0, bytes: [0x52, 0x49, 0x46, 0x46] }, { at: 8, bytes: [0x57, 0x45, 0x42, 0x50] }] },
];

export { PICTURE_SIGNATURES };
