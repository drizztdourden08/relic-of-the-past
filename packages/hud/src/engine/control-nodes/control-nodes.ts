/* @layer shared-hud @kind logic */
import type { HudControlsSpec } from '../../types/hud-controls';
import type { HudNode } from '../../types/hud-node';

const controlNodes = ({ button, faceGround, dpadGround }: HudControlsSpec): HudNode[] => (
  [button, faceGround, dpadGround].filter((node) => node !== undefined)
);

export { controlNodes };
