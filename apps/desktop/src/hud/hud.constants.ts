/* @layer renderer-hud @kind constants */
import type { UIMode } from '@rotp/game-data';

const MAIN_HUD_MODES = new Set<UIMode>(['gameplay', 'text', 'paused_menu']);

const HOST_DRAWN_HUD_MODES = new Set<UIMode>(['save_menu']);

export { HOST_DRAWN_HUD_MODES, MAIN_HUD_MODES };
