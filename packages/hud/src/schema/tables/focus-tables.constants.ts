/* @layer shared-hud @kind constants */
import { HUD_PRESSES } from '../choices.constants';
import type { HudFocus, HudFocusNeighbours, HudPress, HudState } from '../../types';
import type { HudFieldTable } from '../schema.type';

const NEIGHBOUR_TABLE: HudFieldTable<HudFocusNeighbours> = {
  up: { type: 'node', group: 'cursor', label: { key: 'hud:schema.side.up' } },
  down: { type: 'node', group: 'cursor', label: { key: 'hud:schema.side.down' } },
  left: { type: 'node', group: 'cursor', label: { key: 'hud:schema.side.left' } },
  right: { type: 'node', group: 'cursor', label: { key: 'hud:schema.side.right' } },
};

const PRESS_TABLE: HudFieldTable<HudPress> = {
  on: {
    type: 'choice', group: 'buttons', required: true, choices: HUD_PRESSES, default: 'confirm',
    label: { key: 'hud:schema.press.on' },
  },
  act: { type: 'action', group: 'buttons', required: true, default: 'pick', label: { key: 'hud:schema.press.act' } },
  when: {
    type: 'expr', group: 'when', label: { key: 'hud:schema.press.when' }, note: { key: 'hud:schema.press.when.note' },
  },
  yields: {
    type: 'flag', group: 'buttons', label: { key: 'hud:schema.press.yields' }, note: { key: 'hud:schema.press.yields.note' },
  },
  keeps: {
    type: 'flag', group: 'buttons', label: { key: 'hud:schema.press.keeps' }, note: { key: 'hud:schema.press.keeps.note' },
  },
  hint: {
    type: 'words', group: 'buttons', label: { key: 'hud:schema.press.hint' }, note: { key: 'hud:schema.press.hint.note' },
  },
};

const FOCUS_TABLE: HudFieldTable<HudFocus> = {
  when: {
    type: 'expr', group: 'when', label: { key: 'hud:schema.focus.when' }, note: { key: 'hud:schema.focus.when.note' },
  },
  start: {
    type: 'expr', group: 'when', label: { key: 'hud:schema.focus.start' }, note: { key: 'hud:schema.focus.start.note' },
  },
  presses: {
    type: 'objects', of: 'press', group: 'buttons', label: { key: 'hud:schema.focus.presses' },
    note: { key: 'hud:schema.focus.presses.note' },
  },
  neighbours: {
    type: 'object', of: 'neighbours', group: 'cursor', label: { key: 'hud:schema.focus.neighbours' },
    note: { key: 'hud:schema.focus.neighbours.note' },
  },
};

const STATE_TABLE: HudFieldTable<HudState> = {
  if: {
    type: 'expr', group: 'when', required: true, default: 'focused', label: { key: 'hud:schema.state.if' },
    note: { key: 'hud:schema.state.if.note' },
  },
  opacity: { type: 'value', group: 'look', min: 0, max: 1, label: { key: 'hud:schema.state.opacity' } },
  scale: { type: 'value', group: 'look', min: 0, label: { key: 'hud:schema.state.scale' } },
  color: { type: 'paint', group: 'look', label: { key: 'hud:schema.state.color' } },
  style: { type: 'style', group: 'look', label: { key: 'hud:schema.state.style' } },
};

export { FOCUS_TABLE, NEIGHBOUR_TABLE, PRESS_TABLE, STATE_TABLE };
