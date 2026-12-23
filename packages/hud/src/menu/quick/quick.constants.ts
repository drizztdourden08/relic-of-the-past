/* @layer shared-hud @kind constants */
import type { HudMenuPress } from '../../types/hud-interact';

const QUICK_STEPS: Partial<Record<HudMenuPress, 1 | -1>> = { left: -1, up: -1, right: 1, down: 1 };

export { QUICK_STEPS };
