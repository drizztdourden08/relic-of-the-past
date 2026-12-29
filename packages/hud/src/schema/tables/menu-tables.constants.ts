/* @layer shared-hud @kind constants */
import { HUD_GAME_SPEEDS, HUD_PRESSES, HUD_RELEASES, HUD_SIDES } from '../choices.constants';
import type { HudMenu, HudMenuChoice, HudMenuVeil, HudPage, HudPanel, HudQuickMenu } from '../../types';
import type { HudFieldDef, HudFieldTable } from '../schema.type';

const VEIL_FIELD: HudFieldDef = {
  type: 'object', of: 'veil', group: 'look', label: { key: 'hud:schema.menu.veil' },
  note: { key: 'hud:schema.menu.veil.note' },
};

const PLAY_HUD_FIELD: HudFieldDef = {
  type: 'play-hud', group: 'look', label: { key: 'hud:schema.menu.play-hud' },
  note: { key: 'hud:schema.menu.play-hud.note' },
};

const VEIL_TABLE: HudFieldTable<HudMenuVeil> = {
  paint: { type: 'paint', group: 'look', label: { key: 'hud:schema.veil.paint' } },
  blur: { type: 'value', group: 'look', min: 0, label: { key: 'hud:schema.veil.blur' } },
  opacity: { type: 'value', group: 'look', min: 0, max: 1, label: { key: 'hud:schema.state.opacity' } },
};

const PAGE_TABLE: HudFieldTable<HudPage> = {
  title: {
    type: 'words', group: 'identity', required: true, label: { key: 'hud:schema.page.title' },
    note: { key: 'hud:schema.page.title.note' },
  },
  id: {
    type: 'text', group: 'identity', required: true, label: { key: 'hud:schema.page.id' },
    note: { key: 'hud:schema.page.id.note' },
  },
  icon: {
    type: 'picture', group: 'identity', label: { key: 'hud:schema.page.icon' }, note: { key: 'hud:schema.page.icon.note' },
  },
  when: {
    type: 'expr', group: 'when', label: { key: 'hud:schema.page.when' }, note: { key: 'hud:schema.page.when.note' },
  },
  tab: {
    type: 'flag', group: 'identity', default: true, label: { key: 'hud:schema.page.tab' },
    note: { key: 'hud:schema.page.tab.note' },
  },
  presses: {
    type: 'objects', of: 'press', group: 'buttons', label: { key: 'hud:schema.page.presses' },
    note: { key: 'hud:schema.page.presses.note' },
  },
  root: { type: 'root', group: 'tree', label: { key: 'hud:schema.page.root' } },
  pages: { type: 'objects', of: 'page', group: 'tree', label: { key: 'hud:schema.page.pages' } },
};

const PANEL_TABLE: HudFieldTable<HudPanel> = {
  id: {
    type: 'text', group: 'identity', required: true, label: { key: 'hud:schema.page.id' },
    note: { key: 'hud:schema.panel.id.note' },
  },
  when: {
    type: 'expr', group: 'when', label: { key: 'hud:schema.panel.when' }, note: { key: 'hud:schema.panel.when.note' },
  },
  focus: {
    type: 'flag', group: 'cursor', default: true, label: { key: 'hud:schema.panel.focus' },
    note: { key: 'hud:schema.panel.focus.note' },
  },
  at: {
    type: 'choice', group: 'placement', choices: HUD_SIDES, label: { key: 'hud:schema.panel.at' },
    note: { key: 'hud:schema.panel.at.note' },
  },
  outside: {
    type: 'node', group: 'placement', label: { key: 'hud:schema.panel.outside' },
    note: { key: 'hud:schema.panel.outside.note' },
  },
  gap: { type: 'value', group: 'placement', min: 0, default: 0, label: { key: 'hud:schema.panel.gap' } },
  enter: { type: 'motion', group: 'motion', label: { key: 'hud:schema.menu.enter' } },
  exit: { type: 'motion', group: 'motion', label: { key: 'hud:schema.menu.exit' } },
  presses: {
    type: 'objects', of: 'press', group: 'buttons', label: { key: 'hud:schema.panel.presses' },
    note: { key: 'hud:schema.panel.presses.note' },
  },
  root: { type: 'root', group: 'tree', required: true, label: { key: 'hud:schema.page.root' } },
};

const CHOICE_TABLE: HudFieldTable<HudMenuChoice> = {
  id: {
    type: 'text', group: 'identity', required: true, label: { key: 'hud:schema.page.id' },
    note: { key: 'hud:schema.choice.id.note' },
  },
  values: {
    type: 'numbers', group: 'content', required: true, label: { key: 'hud:schema.choice.values' },
    note: { key: 'hud:schema.choice.values.note' },
  },
};

const MENU_TABLE: HudFieldTable<HudMenu> = {
  start: {
    type: 'page', group: 'identity', label: { key: 'hud:schema.menu.start' }, note: { key: 'hud:schema.menu.start.note' },
  },
  remember: { type: 'flag', group: 'identity', label: { key: 'hud:schema.menu.remember' } },
  roleButtons: {
    type: 'flag', group: 'buttons', label: { key: 'hud:schema.menu.role-buttons' },
    note: { key: 'hud:schema.menu.role-buttons.note' },
  },
  presses: {
    type: 'objects', of: 'press', group: 'buttons', required: true, label: { key: 'hud:schema.menu.presses' },
    note: { key: 'hud:schema.menu.presses.note' },
  },
  mapPresses: {
    type: 'objects', of: 'press', group: 'buttons', label: { key: 'hud:schema.menu.map-presses' },
    note: { key: 'hud:schema.menu.map-presses.note' },
  },
  choices: {
    type: 'objects', of: 'choice', group: 'buttons', label: { key: 'hud:schema.menu.choices' },
    note: { key: 'hud:schema.menu.choices.note' },
  },
  veil: VEIL_FIELD,
  playHud: PLAY_HUD_FIELD,
  hideLink: { type: 'flag', group: 'look', label: { key: 'hud:schema.menu.hide-link' } },
  enter: { type: 'motion', group: 'motion', label: { key: 'hud:schema.menu.enter' } },
  exit: { type: 'motion', group: 'motion', label: { key: 'hud:schema.menu.exit' } },
  shell: { type: 'root', group: 'tree', required: true, label: { key: 'hud:schema.menu.shell' } },
  pages: { type: 'objects', of: 'page', group: 'tree', required: true, label: { key: 'hud:schema.menu.pages' } },
  panels: { type: 'objects', of: 'panel', group: 'tree', label: { key: 'hud:schema.menu.panels' } },
};

const QUICK_TABLE: HudFieldTable<HudQuickMenu> = {
  list: {
    type: 'lists', of: 'list', group: 'content', required: true,
    label: { key: 'hud:schema.quick.list' }, note: { key: 'hud:schema.quick.list.note' },
  },
  onRelease: {
    type: 'choice', group: 'buttons', required: true, choices: HUD_RELEASES, default: 'use',
    label: { key: 'hud:schema.quick.on-release' }, note: { key: 'hud:schema.quick.on-release.note' },
  },
  game: {
    type: 'choice', group: 'look', required: true, choices: HUD_GAME_SPEEDS, default: 'stop',
    label: { key: 'hud:schema.quick.game' },
  },
  slowStep: {
    type: 'value', group: 'look', min: 16, default: 100, label: { key: 'hud:schema.quick.slow-step' },
    note: { key: 'hud:schema.quick.slow-step.note' },
  },
  cancel: {
    type: 'choice', group: 'buttons', choices: HUD_PRESSES, default: 'cancel',
    label: { key: 'hud:schema.quick.cancel' }, note: { key: 'hud:schema.quick.cancel.note' },
  },
  repeatDelay: {
    type: 'value', group: 'buttons', min: 0, default: 350, label: { key: 'hud:schema.quick.repeat-delay' },
    note: { key: 'hud:schema.quick.repeat-delay.note' },
  },
  repeatEvery: {
    type: 'value', group: 'buttons', min: 0, default: 120, label: { key: 'hud:schema.quick.repeat-every' },
    note: { key: 'hud:schema.quick.repeat-every.note' },
  },
  veil: VEIL_FIELD,
  playHud: PLAY_HUD_FIELD,
  root: { type: 'root', group: 'tree', required: true, label: { key: 'hud:schema.page.root' } },
};

export { CHOICE_TABLE, MENU_TABLE, PAGE_TABLE, PANEL_TABLE, QUICK_TABLE, VEIL_TABLE };
