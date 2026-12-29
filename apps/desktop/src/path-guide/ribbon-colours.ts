/* @layer renderer-lib @kind logic */
import type { GameSettings } from '@rotp/features';
import { RIBBON_COLOURS, hexColours } from '@rotp/game-core';
import type { RibbonFrame } from '@rotp/game-core';

const ribbonColours = ({ pathColour, hudHighlightPrimary }: Pick<GameSettings, 'pathColour' | 'hudHighlightPrimary'>): RibbonFrame['colours'] =>
  (pathColour === 'hud' ? hexColours(hudHighlightPrimary) : RIBBON_COLOURS[pathColour]);

export { ribbonColours };
