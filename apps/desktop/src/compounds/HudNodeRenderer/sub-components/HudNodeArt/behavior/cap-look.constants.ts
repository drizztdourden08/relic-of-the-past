/* @layer renderer-hud @kind constants */
import type { HudCap, HudGlyphPosition } from '@rotp/hud';

const LETTER_WHITE = '#ffffff';
const LETTER_DARK = '#12121a';

const PLAIN_LETTER = { color: LETTER_WHITE, edge: LETTER_DARK, size: 1, x: 0, y: 0 } as const;

const PLAIN_CAP = { edgeWidth: 0.05, light: 0.35, shade: 0.35, pressed: 0 } as const satisfies HudCap;

const CAP_POSITIONS: readonly HudGlyphPosition[] = ['SOUTH', 'EAST', 'WEST', 'NORTH', 'RIGHT_SHOULDER'];

export { CAP_POSITIONS, PLAIN_CAP, PLAIN_LETTER };
