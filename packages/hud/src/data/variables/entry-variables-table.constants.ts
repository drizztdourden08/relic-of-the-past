/* @layer shared-hud @kind data */
import { FILES_ENTRY_VARIABLES } from './files-variables-table.constants';
import { MAP_ENTRY_VARIABLES } from './map-page-variables-table.constants';
import type { HudVariableDef } from './variables.type';

const HUD_ENTRY_VARIABLES: readonly HudVariableDef[] = [
  { name: 'owned', note: { key: 'hud:variable.owned.note' } },
  { name: 'worn', note: { key: 'hud:variable.worn.note' } },
  { name: 'picked', note: { key: 'hud:variable.picked.note' } },
  { name: 'focused', note: { key: 'hud:variable.focused.note' } },
  { name: 'active', note: { key: 'hud:variable.active.note' } },
  { name: 'amount', note: { key: 'hud:variable.amount.note' } },
  { name: 'has_amount', note: { key: 'hud:variable.has-amount.note' } },
  { name: 'tier', note: { key: 'hud:variable.tier.note' } },
  { name: 'tiers', note: { key: 'hud:variable.tiers.note' } },
  { name: 'has_pair', note: { key: 'hud:variable.has-pair.note' } },
  { name: 'slot', note: { key: 'hud:variable.slot.note' } },
  { name: 'side', note: { key: 'hud:variable.side.note' } },
  { name: 'magic', note: { key: 'hud:variable.magic.note' } },
  { name: 'magic_drain', note: { key: 'hud:variable.magic-drain.note' } },
  { name: 'action', note: { key: 'hud:variable.action.note' } },
  { name: 'acquired', note: { key: 'hud:variable.acquired.note' } },
  { name: 'name_order', note: { key: 'hud:variable.name-order.note' } },
  { name: 'group_order', note: { key: 'hud:variable.group-order.note' } },
  { name: 'can_swap', note: { key: 'hud:variable.can-swap.note' } },
  { name: 'versions', note: { key: 'hud:variable.versions.note' } },
  { name: 'custom_order', note: { key: 'hud:variable.custom-order.note' } },
  ...MAP_ENTRY_VARIABLES,
  ...FILES_ENTRY_VARIABLES,
];

const CURSOR_NAMES = ['owned', 'worn', 'picked', 'focused'] as const;

export { CURSOR_NAMES, HUD_ENTRY_VARIABLES };
