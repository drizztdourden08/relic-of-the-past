/* @layer shared-together @kind constants */
const MESSAGE_VERSION = 1;
const HEAD_BYTES = 2;
const POSE_HEAD_BYTES = 8;
const HASH_BYTES = 16;
const HEX_PER_BYTE = 2;
const UNSEEN_LETTERS = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu;
const MAX_NAME_BYTES = 48;
const MAX_SHEET_BYTES = 64 * 1024;

const MESSAGE_CODE = { 'pose': 1, 'hello': 2, 'want-sheet': 3, 'sheet': 4 } as const;

export {
  HASH_BYTES, HEAD_BYTES, HEX_PER_BYTE, MAX_NAME_BYTES, MAX_SHEET_BYTES, MESSAGE_CODE, MESSAGE_VERSION, POSE_HEAD_BYTES, UNSEEN_LETTERS,
};
