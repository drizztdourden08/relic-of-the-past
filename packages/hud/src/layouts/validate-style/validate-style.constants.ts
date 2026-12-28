/* @layer shared-hud @kind constants */
import { HUD_CORNERS, HUD_FRAMES, choiceValues } from '../../schema';

const BORDER_STYLES = ['solid', 'dashed', 'dotted'] as const;
const TINT_MODES = ['multiply', 'replace'] as const;
const REPEATS = ['none', 'repeat', 'repeat-x', 'repeat-y'] as const;
const IMAGE_SIZES = ['contain', 'cover', 'tile'] as const;
const GRADIENTS = ['linear', 'radial'] as const;
const BORDER_SIDES = ['top', 'right', 'bottom', 'left'] as const;
const SIDES_SHAPE = `{ ${BORDER_SIDES.map((side) => `${side}?`).join(', ')} }`;
const SHADOW_KEYS = ['x', 'y', 'blur', 'spread', 'color', 'opacity', 'inset'] as const;
const STYLE_KEYS = [
  'background', 'border', 'radius', 'corner', 'shadow', 'outline', 'tint', 'clip', 'frame', 'picture', 'texture',
] as const;
const CORNERS = choiceValues(HUD_CORNERS);
const FRAMES = choiceValues(HUD_FRAMES);

export {
  BORDER_SIDES, BORDER_STYLES, CORNERS, FRAMES, GRADIENTS, IMAGE_SIZES, REPEATS, SHADOW_KEYS, SIDES_SHAPE, STYLE_KEYS,
  TINT_MODES,
};
