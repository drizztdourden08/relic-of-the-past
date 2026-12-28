/* @layer shared-hud @kind constants */
import type { HudPress } from '../../types/hud-interact';

const PANEL_KEY = 'panel:';

const LEAVE_PANEL: HudPress = { on: 'cancel', act: { do: 'close-panel' } };

export { LEAVE_PANEL, PANEL_KEY };
