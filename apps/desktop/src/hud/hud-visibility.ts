/* @layer renderer-hud @kind logic */
import type { UIMode } from '@rotp/game-data';
import { HOST_DRAWN_HUD_MODES, MAIN_HUD_MODES } from './hud.constants';

const isMainHudVisibleForMode = (mode: UIMode, hostDrawn = false): boolean =>
  MAIN_HUD_MODES.has(mode) || (hostDrawn && HOST_DRAWN_HUD_MODES.has(mode));

export { isMainHudVisibleForMode };
