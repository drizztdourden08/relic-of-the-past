/* @layer packages @kind constants */
const COLOUR_LINE_RE = /^(\S) #([0-9a-fA-F]{6})$/;
const CLEAR = '.';
const CHANNEL_BYTES = 4;
const SOLID = 255;
const DRAWING_RE = /^\.drawings\/((?:people|items)\/[^/]+)\.txt$/;

export { CHANNEL_BYTES, CLEAR, COLOUR_LINE_RE, DRAWING_RE, SOLID };
