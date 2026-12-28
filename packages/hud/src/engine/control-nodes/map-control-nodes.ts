/* @layer shared-hud @kind logic */
import type { HudControlsSpec } from '../../types/hud-controls';
import type { HudNode } from '../../types/hud-node';

const mapControlNodes = (spec: HudControlsSpec, map: (node: HudNode) => HudNode | null): HudControlsSpec => {
  const { button, faceGround, dpadGround, ...plain } = spec;
  const face = faceGround && map(faceGround);
  const dpad = dpadGround && map(dpadGround);
  return {
    ...plain,
    button: map(button) ?? button,
    ...(face ? { faceGround: face } : {}),
    ...(dpad ? { dpadGround: dpad } : {}),
  };
};

export { mapControlNodes };
