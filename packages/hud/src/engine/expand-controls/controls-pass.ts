/* @layer shared-hud @kind logic */
import { CONTROLLER_MAPS } from '../../data/controllers';
import { controlMetrics } from './control-metrics';
import { USUAL_FILL } from './expand-controls.constants';
import type { HudControls } from '../../types/hud-controls';
import type { ControlsPass, PassStart } from './expand-controls.type';

const slotReader = (
  slots: HudControls['slots'], numbers: Readonly<Partial<Record<string, number>>> = {}, usual = 0,
) => (slot: number): number => numbers[slots.find((one) => one.slot === slot)?.at ?? ''] ?? usual;

const controlsPass = ({ id, spec, controls, state, expandNode }: PassStart): ControlsPass => {
  const { kind, slots } = controls;
  const { fill, drop, dpadUnder, reach = 0, roomy } = CONTROLLER_MAPS[kind];
  const keys = Number(kind === 'keyboard');
  return {
    id, suffix: state.pass?.suffix ?? '', spec, metrics: controlMetrics(spec, { ...state.scope, keys }), state,
    count: slots.length, keys, expandNode, fillOf: slotReader(slots, fill, USUAL_FILL), dropOf: slotReader(slots, drop),
    dpadUnder, reach: (spec.roomy ? roomy?.reach : undefined) ?? reach,
  };
};

export { controlsPass };
