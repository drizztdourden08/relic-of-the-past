/* @layer renderer-components @kind constants */
import type { HudBorderStyle, HudTintMode } from '@rotp/hud';

const BORDER_STYLES: readonly HudBorderStyle[] = ['solid', 'dashed', 'dotted'];
const TINT_MODES: readonly HudTintMode[] = ['multiply', 'replace'];
const MAX_OUTLINE_PX = 2;
const CORNERS = ['TL', 'TR', 'BR', 'BL'] as const;

export { BORDER_STYLES, CORNERS, MAX_OUTLINE_PX, TINT_MODES };
