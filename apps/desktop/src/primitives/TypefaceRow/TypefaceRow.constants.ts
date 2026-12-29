/* @layer renderer-hud @kind constants */
const CELL_H = 16;

const JAPANESE_ARROW = String.fromCharCode(0xe0e4);

const TYPEFACE_LETTERS: Readonly<Record<string, string>> = { '[...]': '\u2026', [JAPANESE_ARROW]: '>' };

export { CELL_H, TYPEFACE_LETTERS };
