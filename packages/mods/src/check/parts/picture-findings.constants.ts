/* @layer packages @kind constants */
const PICTURE_BYTES = 1024 * 1024;

const PICTURE_MARKS: Readonly<Record<string, (bytes: Uint8Array) => boolean>> = {
  png: (bytes) => bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47,
  jpg: (bytes) => bytes[0] === 0xff && bytes[1] === 0xd8,
  webp: (bytes) => bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[8] === 0x57 && bytes[9] === 0x45,
};

export { PICTURE_BYTES, PICTURE_MARKS };
