/* @layer shared-hud @kind logic */
import type { HudPanel } from '../../types/hud-menu';

const takesFocus = ({ focus }: HudPanel): boolean => focus !== false;

export { takesFocus };
