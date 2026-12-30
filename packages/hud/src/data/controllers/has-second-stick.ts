/* @layer shared-hud @kind logic */
import type { HudControllerKind } from '../../types/hud-controls';

const hasSecondStick = (kind: HudControllerKind): boolean => kind !== 'snes' && kind !== 'touch' && kind !== 'keyboard';

export { hasSecondStick };
