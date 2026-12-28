/* @layer shared-hud @kind constants */
import type { HudPanelSide } from '../../types/hud-menu';

const OPPOSITE: Readonly<Record<HudPanelSide, HudPanelSide>> = { up: 'down', down: 'up', left: 'right', right: 'left' };

export { OPPOSITE };
