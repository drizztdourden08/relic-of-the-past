/* @layer shared-hud @kind data */
import type { HudVariableDef } from './variables.type';

const HUD_CONTROL_VARIABLES: readonly HudVariableDef[] = [
  { name: 'slot', note: { key: 'hud:variable.control-slot.note' } },
  { name: 'filled', note: { key: 'hud:variable.slot-filled.note' } },
  { name: 'action', note: { key: 'hud:variable.action.note' } },
  { name: 'amount', note: { key: 'hud:variable.amount.note' } },
  { name: 'has_amount', note: { key: 'hud:variable.has-amount.note' } },
  { name: 'side', note: { key: 'hud:variable.slot-side.note' } },
  { name: 'pressed', note: { key: 'hud:variable.pressed.note' } },
  { name: 'size', note: { key: 'hud:variable.control-size.note' } },
  { name: 'x', note: { key: 'hud:variable.control-x.note' } },
  { name: 'y', note: { key: 'hud:variable.control-y.note' } },
  { name: 'dpad', note: { key: 'hud:variable.control-dpad.note' } },
  { name: 'cross', note: { key: 'hud:variable.control-cross.note' } },
  { name: 'fill', note: { key: 'hud:variable.control-fill.note' } },
  { name: 'keys', note: { key: 'hud:variable.control-keys.note' } },
];

export { HUD_CONTROL_VARIABLES };
