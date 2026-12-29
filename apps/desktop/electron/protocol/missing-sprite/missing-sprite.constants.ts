/* @layer electron-main @kind constants */
const PIXEL_BYTES = 4;
const ALPHA_BYTE = 3;
const OUTLINE_ALPHA = 200;
const INSIDE_ALPHA = 26;
const GRAY_SHARE = 0.5;
const PNG_HEADERS = { 'content-type': 'image/png', 'cache-control': 'no-cache' };
const NOT_FOUND = 404;

export { ALPHA_BYTE, GRAY_SHARE, INSIDE_ALPHA, NOT_FOUND, OUTLINE_ALPHA, PIXEL_BYTES, PNG_HEADERS };
