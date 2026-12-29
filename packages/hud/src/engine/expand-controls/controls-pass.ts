/* @layer shared-hud @kind logic */
import { CONTROLLER_MAPS } from '../../data/controllers';
import { controlMetrics } from './control-metrics';
import { USUAL_FILL } from './expand-controls.constants';
import type { HudControls } from '../../types/hud-controls';
import type { ControlsPass, PassStart } from './expand-controls.type';

const fillReader = ({ kind, slots }: HudControls): ControlsPass['fillOf'] => {
  const { fill = {} } = CONTROLLER_MAPS[kind];
  return (slot) => fill[slots.find((one) => one.slot === slot)?.at ?? ''] ?? USUAL_FILL;
};

const controlsPass = ({ id, spec, controls, state, expandNode }: PassStart): ControlsPass => {
  const keys = Number(controls.kind === 'keyboard');
  return {
    id, suffix: state.pass?.suffix ?? '', spec, metrics: controlMetrics(spec, { ...state.scope, keys }), state,
    count: controls.slots.length, keys, expandNode, fillOf: fillReader(controls),
  };
};

export { controlsPass };
