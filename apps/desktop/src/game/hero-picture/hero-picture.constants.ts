/* @layer renderer-lib @kind constants */
import type { HudHeroPiece } from '@rotp/hud';

const PIECE_NUMBERS: Readonly<Record<HudHeroPiece, number>> = { mail: 2, sword: 3, shield: 4, bow: 5, gloves: 6 };

const LEAST_PIXELS = 3;

const AIM_HEIGHT: Readonly<Record<HudHeroPiece, number>> = { mail: 0.15, sword: 0.5, shield: 0.45, bow: 0.8, gloves: 0.7 };

export { AIM_HEIGHT, LEAST_PIXELS, PIECE_NUMBERS };
