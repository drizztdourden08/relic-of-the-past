/* @layer bridge-wasm @kind constants */
const ELLIPSIS = '...';
const CHARACTER_CUTS = [16, 12, 8];

const NAME_TAIL = /[^A-Za-z0-9]+$/;
const TRANSLATED_NAME_TAIL = /[^\p{L}\p{M}\p{N}]+$/u;

export { CHARACTER_CUTS, ELLIPSIS, NAME_TAIL, TRANSLATED_NAME_TAIL };
