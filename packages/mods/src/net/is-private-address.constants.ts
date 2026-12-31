/* @layer packages @kind constants */
const PRIVATE_RANGES: readonly (readonly [number, number])[] = [
  [0x00000000, 8], [0x0a000000, 8], [0x64400000, 10], [0x7f000000, 8], [0xa9fe0000, 16], [0xac100000, 12], [0xc0000000, 24],
  [0xc0a80000, 16], [0xc6120000, 15], [0xe0000000, 4], [0xf0000000, 4],
];
const PUBLIC_V6_RE = /^[23][0-9a-f]{3}:/i;
const V4_RE = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
const WRAPPED_V6_RE = /^(?:2002:|2001:0{0,3}:|64:ff9b:)/i;

export { PRIVATE_RANGES, PUBLIC_V6_RE, V4_RE, WRAPPED_V6_RE };
