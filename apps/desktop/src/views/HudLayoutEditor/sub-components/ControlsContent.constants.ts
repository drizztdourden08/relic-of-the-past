/* @layer renderer-components @kind constants */
import type { ControlGround } from './ControlsContent.type';

const CONTROL_GROUNDS: readonly ControlGround[] = [
  {
    field: 'faceGround', label: 'hud-editor:controls-content.face-ground',
    add: 'hud-editor:controls-content.face-ground.add', remove: 'hud-editor:controls-content.face-ground.remove',
  },
  {
    field: 'dpadGround', label: 'hud-editor:controls-content.dpad-ground',
    add: 'hud-editor:controls-content.dpad-ground.add', remove: 'hud-editor:controls-content.dpad-ground.remove',
  },
];

export { CONTROL_GROUNDS };
