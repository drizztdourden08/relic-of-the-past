/* @layer renderer-components @kind constants */
import type { HudShadow } from '@rotp/hud';
import { HUD_BLACK } from '../HudLayoutEditor.constants';

const BLANK_SHADOW: HudShadow = { x: 0, y: 2, blur: 0, color: HUD_BLACK };

const CONTOUR_SHADOWS: readonly HudShadow[] = [
  { x: 0, y: 0, blur: 0.6, color: HUD_BLACK, opacity: 0.9 },
  { x: 0.5, y: 0.8, blur: 1.2, color: HUD_BLACK, opacity: 0.55 },
];

export { BLANK_SHADOW, CONTOUR_SHADOWS };
