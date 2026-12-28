/* @layer shared-game @kind constants */
const ART_FIRST_INDEX = 80;

const ART_INK = 'o';

const GROUND_PIXEL = 3;

const INK_PIXEL = 2;

const BLANK_ROW = '........';

const MENU_ART: Readonly<Record<string, readonly string[]>> = {
  X: [BLANK_ROW, '.oo.ooo.', '.oo.ooo.', '..oooo..', '...oo...', '..oooo..', '.ooo.oo.', '.ooo.oo.'],
  Z: [BLANK_ROW, '.oooooo.', '....ooo.', '...ooo..', '..ooo...', '.ooo....', '.oooooo.', BLANK_ROW],
  '-': [BLANK_ROW, BLANK_ROW, BLANK_ROW, '..oooo..', '..oooo..', BLANK_ROW, BLANK_ROW, BLANK_ROW],
  '\u0300': [BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, '..oo....', '...oo...', BLANK_ROW],
  '\u0301': [BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, '....oo..', '...oo...', BLANK_ROW],
  '\u0302': [BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, '...oo...', '..o..o..', BLANK_ROW],
  '\u0303': [BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, '..oo..o.', '.o..oo..', BLANK_ROW],
  '\u0307': [BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, '...oo...', '...oo...', BLANK_ROW],
  '\u0308': [BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, '.oo..oo.', BLANK_ROW],
  '\u030a': [BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, '...oo...', '..o..o..', '...oo...', BLANK_ROW],
  '\u030c': [BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, BLANK_ROW, '..o..o..', '...oo...', BLANK_ROW],
};

const ART_GLYPHS: readonly string[] = Object.keys(MENU_ART);

export { ART_FIRST_INDEX, ART_GLYPHS, ART_INK, GROUND_PIXEL, INK_PIXEL, MENU_ART };
