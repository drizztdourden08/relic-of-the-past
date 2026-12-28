/* @layer shared-hud @kind logic */
import type { HudList } from '../../types/hud-interact';

const hasSorts = ({ sorts }: HudList): boolean => sorts !== undefined && sorts.length > 0;

export { hasSorts };
