/* @layer renderer-hud @kind logic */
import { hostDrawnHud } from '@rotp/features';
import type { HudDrawChoice } from './hooks.type';

const layoutHudDrawn = ({ mode, style, enhancedParts }: HudDrawChoice, spritesAvailable: boolean): boolean =>
  mode === 'enhanced' && hostDrawnHud(style) && enhancedParts.includes('main') && spritesAvailable;

export { layoutHudDrawn };
