/* @layer renderer-app @kind constants */
const DEFAULT_NAME = 'rotp-shot';
const NAME_SHAPE = /^[a-z0-9][a-z0-9_-]{0,63}$/i;
const BASE64_CHUNK = 0x8000;
const PNG = 'image/png';

export {
  BASE64_CHUNK, DEFAULT_NAME, NAME_SHAPE, PNG,
};
