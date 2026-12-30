/* @layer bridge-wasm @kind constants */
import type { RibbonColour, RibbonLook, RibbonRgb } from './path-ribbon.type';

const RIBBON_LABEL = '[PathRibbon]';

const RIBBON_COLOURS: Readonly<Record<RibbonColour, readonly [deep: RibbonRgb, pale: RibbonRgb]>> = {
  gold: [[1, 0.67, 0.2], [1, 0.97, 0.84]],
  green: [[0.32, 0.86, 0.42], [0.93, 1, 0.9]],
  blue: [[0.3, 0.66, 1], [0.9, 0.97, 1]],
  violet: [[0.7, 0.42, 1], [0.97, 0.91, 1]],
};

const PALE_SHARE = 0.82;

const AHEAD_PX: Readonly<Record<RibbonLook, number>> = { pixels: 260, soft: 420 };

const WHOLE_WAY_PX = 1e5;

const LOOK_STRENGTH: Readonly<Record<RibbonLook, number>> = { pixels: 1, soft: 0.72 };

const HALF_WIDTH_PX = 15;
const WHIRL_HALF_PX = 16;
const LINE_STEP_PX = 4;
const CORNER_CUTS = 3;
const ROUND_PASSES = 2;
const ROUND_REACH = 4;
const TANGENT_REACH = 2;
const VERTEX_FLOATS = 7;
const WHIRL_KIND = 2;
const CORNERS = [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const;

const HEX_COLOUR = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})/i;
const FULL_BYTE = 255;

const HUD_MASK = { width: 256, height: 64 } as const;

const NO_GROUND ={ side: 0, x: 0, y: 0 } as const;

export {
  AHEAD_PX, CORNERS, CORNER_CUTS, FULL_BYTE, HALF_WIDTH_PX, HEX_COLOUR, HUD_MASK, LINE_STEP_PX, LOOK_STRENGTH, NO_GROUND, PALE_SHARE, RIBBON_COLOURS,
  RIBBON_LABEL, ROUND_PASSES, ROUND_REACH, TANGENT_REACH, VERTEX_FLOATS, WHIRL_HALF_PX, WHIRL_KIND, WHOLE_WAY_PX,
};
