/* @layer shared-hud @kind constants */
import { HUD_NAME_KEYS } from '../name-key-choices.constants';
import type { HudActionTable } from '../schema.type';

const ACTION_TABLE: HudActionTable = {
  pick: { label: { key: 'hud:schema.action.pick' }, note: { key: 'hud:schema.action.pick.note' }, fields: {} },
  use: { label: { key: 'hud:schema.action.use' }, fields: {} },
  wear: { label: { key: 'hud:schema.action.wear' }, fields: {} },
  assign: {
    label: { key: 'hud:schema.action.assign' },
    note: { key: 'hud:schema.action.assign.note' },
    fields: {
      slot: {
        type: 'value', group: 'buttons', min: 1, label: { key: 'hud:schema.action.slot' },
        note: { key: 'hud:schema.action.slot.note' },
      },
      toggle: {
        type: 'flag', group: 'buttons', label: { key: 'hud:schema.action.toggle' },
        note: { key: 'hud:schema.action.toggle.note' },
      },
    },
  },
  carry: { label: { key: 'hud:schema.action.carry' }, note: { key: 'hud:schema.action.carry.note' }, fields: {} },
  place: { label: { key: 'hud:schema.action.place' }, note: { key: 'hud:schema.action.place.note' }, fields: {} },
  unassign: { label: { key: 'hud:schema.action.unassign' }, fields: {} },
  'stop-assigning': { label: { key: 'hud:schema.action.stop-assigning' }, fields: {} },
  page: {
    label: { key: 'hud:schema.action.page' },
    fields: { to: { type: 'page', group: 'buttons', required: true, label: { key: 'hud:schema.action.to-page' } } },
  },
  'step-page': {
    label: { key: 'hud:schema.action.step-page' },
    note: { key: 'hud:schema.action.step-page.note' },
    fields: {
      by: { type: 'step', group: 'buttons', required: true, default: 1, label: { key: 'hud:schema.action.by' } },
      level: {
        type: 'integer', group: 'buttons', min: 0, max: 8, label: { key: 'hud:schema.level' },
        note: { key: 'hud:schema.level.note' },
      },
      wrap: { type: 'flag', group: 'buttons', label: { key: 'hud:schema.action.wrap' } },
    },
  },
  focus: {
    label: { key: 'hud:schema.action.focus' },
    fields: { to: { type: 'node', group: 'buttons', required: true, label: { key: 'hud:schema.action.to-node' } } },
  },
  'step-sort': {
    label: { key: 'hud:schema.action.step-sort' },
    fields: {
      list: {
        type: 'list-ref', group: 'buttons', required: true, default: 'items', label: { key: 'hud:schema.action.list' },
      },
    },
  },
  'step-choice': {
    label: { key: 'hud:schema.action.step-choice' }, note: { key: 'hud:schema.action.step-choice.note' },
    fields: {
      choice: { type: 'menu-choice', group: 'buttons', required: true, label: { key: 'hud:schema.action.choice' } },
      to: {
        type: 'value', group: 'buttons', label: { key: 'hud:schema.action.choice-to' },
        note: { key: 'hud:schema.action.choice-to.note' },
      },
    },
  },
  'open-panel': {
    label: { key: 'hud:schema.action.open-panel' }, note: { key: 'hud:schema.action.open-panel.note' },
    fields: { panel: { type: 'panel', group: 'buttons', required: true, label: { key: 'hud:schema.action.panel' } } },
  },
  'toggle-panel': {
    label: { key: 'hud:schema.action.toggle-panel' },
    fields: { panel: { type: 'panel', group: 'buttons', required: true, label: { key: 'hud:schema.action.panel' } } },
  },
  'close-panel': {
    label: { key: 'hud:schema.action.close-panel' }, note: { key: 'hud:schema.action.close-panel.note' },
    fields: { panel: { type: 'panel', group: 'buttons', label: { key: 'hud:schema.action.panel' } } },
  },
  'step-panel': {
    label: { key: 'hud:schema.action.step-panel' }, note: { key: 'hud:schema.action.step-panel.note' },
    fields: {
      by: { type: 'step', group: 'buttons', required: true, default: 1, label: { key: 'hud:schema.action.by' } },
    },
  },
  choose: { label: { key: 'hud:schema.action.choose' }, note: { key: 'hud:schema.action.choose.note' }, fields: {} },
  turn: {
    label: { key: 'hud:schema.action.turn' }, note: { key: 'hud:schema.action.turn.note' },
    fields: {
      by: { type: 'step', group: 'buttons', required: true, default: 1, label: { key: 'hud:schema.action.by' } },
    },
  },
  'show-map': {
    label: { key: 'hud:schema.action.show-map' }, note: { key: 'hud:schema.action.show-map.note' }, fields: {},
  },
  'step-floor': {
    label: { key: 'hud:schema.action.step-floor' },
    fields: {
      by: { type: 'step', group: 'buttons', required: true, default: 1, label: { key: 'hud:schema.action.by' } },
    },
  },
  'show-floor': {
    label: { key: 'hud:schema.action.show-floor' }, note: { key: 'hud:schema.action.show-floor.note' }, fields: {},
  },
  'step-zoom': {
    label: { key: 'hud:schema.action.step-zoom' }, note: { key: 'hud:schema.action.step-zoom.note' },
    fields: {
      by: { type: 'step', group: 'buttons', required: true, default: 1, label: { key: 'hud:schema.action.by' } },
    },
  },
  'set-pin': {
    label: { key: 'hud:schema.action.set-pin' }, note: { key: 'hud:schema.action.set-pin.note' }, fields: {},
  },
  'other-world': {
    label: { key: 'hud:schema.action.other-world' }, note: { key: 'hud:schema.action.other-world.note' }, fields: {},
  },
  'step-landing': {
    label: { key: 'hud:schema.action.step-landing' },
    fields: {
      by: { type: 'step', group: 'buttons', required: true, default: 1, label: { key: 'hud:schema.action.by' } },
    },
  },
  'landing-order': {
    label: { key: 'hud:schema.action.landing-order' }, note: { key: 'hud:schema.action.landing-order.note' }, fields: {},
  },
  fly: {
    label: { key: 'hud:schema.action.fly' }, note: { key: 'hud:schema.action.fly.note' }, fields: {},
  },
  'file-line': {
    label: { key: 'hud:schema.action.file-line' }, note: { key: 'hud:schema.action.file-line.note' },
    fields: {
      line: { type: 'value', group: 'buttons', required: true, min: 0, default: 0, label: { key: 'hud:schema.action.line' } },
    },
  },
  letter: {
    label: { key: 'hud:schema.action.letter' }, note: { key: 'hud:schema.action.letter.note' }, fields: {},
  },
  'name-key': {
    label: { key: 'hud:schema.action.name-key' }, note: { key: 'hud:schema.action.name-key.note' },
    fields: { key: { type: 'choice', group: 'buttons', choices: HUD_NAME_KEYS, label: { key: 'hud:schema.action.key' } } },
  },
  save: {
    label: { key: 'hud:schema.action.save' },
    fields: { close: { type: 'flag', group: 'buttons', label: { key: 'hud:schema.action.save-close' } } },
  },
  'save-quit': { label: { key: 'hud:schema.action.save-quit' }, fields: {} },
  options: {
    label: { key: 'hud:schema.action.options' },
    fields: {
      to: {
        type: 'app-page', group: 'buttons', default: 'game/picture', label: { key: 'hud:schema.action.to-settings' },
        note: { key: 'hud:schema.action.to-settings.note' },
      },
    },
  },
  close: { label: { key: 'hud:schema.action.close' }, fields: {} },
};

export { ACTION_TABLE };
