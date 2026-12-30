/* @layer shared-hud @kind constants */
import { HUD_BAR_WAYS, HUD_HERO_PIECES, HUD_HERO_PLACES, HUD_LINK_BENDS, HUD_POSES, HUD_SIDES } from '../choices.constants';
import type { HudHeroPoseRule } from '../../types';
import type { HudFieldTable, HudElementTable } from '../schema.type';

const POSE_TABLE: HudFieldTable<HudHeroPoseRule> = {
  pose: {
    type: 'choice', group: 'content', required: true, choices: HUD_POSES, default: 'stand',
    label: { key: 'hud:schema.hero.pose' },
  },
  when: { type: 'expr', group: 'when', label: { key: 'hud:schema.press.when' } },
  time: {
    type: 'value', group: 'content', min: 0, label: { key: 'hud:schema.hero.time' },
    note: { key: 'hud:schema.hero.time.note' },
  },
  step: {
    type: 'value', group: 'content', min: 0, label: { key: 'hud:schema.hero.step' },
    note: { key: 'hud:schema.hero.step.note' },
  },
};

const LINK_PART: HudElementTable['link'] = {
  family: 'menu',
  label: { key: 'hud:schema.part.link' },
  note: { key: 'hud:schema.part.link.note' },
  fields: {
    from: { type: 'node', group: 'content', required: true, label: { key: 'hud:schema.link.from' } },
    to: { type: 'node', group: 'content', required: true, label: { key: 'hud:schema.link.to' } },
    color: {
      type: 'paint', group: 'content', required: true, default: '#ffffff', label: { key: 'hud:schema.state.color' },
    },
    width: { type: 'value', group: 'content', required: true, min: 0, default: 1, label: { key: 'hud:schema.link.width' } },
    bend: { type: 'choice', group: 'content', choices: HUD_LINK_BENDS, label: { key: 'hud:schema.link.bend' } },
    dot: { type: 'value', group: 'content', min: 0, label: { key: 'hud:schema.link.dot' } },
    slot: {
      type: 'value', group: 'content', min: 1, label: { key: 'hud:schema.link.slot' },
      note: { key: 'hud:schema.link.slot.note' },
    },
    hero: {
      type: 'node', group: 'content', label: { key: 'hud:schema.link.hero' }, note: { key: 'hud:schema.link.hero.note' },
    },
    piece: { type: 'choice', group: 'content', choices: HUD_HERO_PIECES, label: { key: 'hud:schema.link.piece' } },
    faint: {
      type: 'value', group: 'content', min: 0, max: 1, label: { key: 'hud:schema.link.faint' },
      note: { key: 'hud:schema.link.faint.note' },
    },
  },
};

const BAR_PART: HudElementTable['bar'] = {
  family: 'menu',
  label: { key: 'hud:schema.part.bar' },
  note: { key: 'hud:schema.part.bar.note' },
  fields: {
    value: { type: 'value', group: 'content', required: true, default: 1, label: { key: 'hud:schema.bar.value' } },
    max: { type: 'value', group: 'content', required: true, default: 2, label: { key: 'hud:schema.bar.max' } },
    fill: { type: 'paint', group: 'content', required: true, default: '#ffffff', label: { key: 'hud:schema.bar.fill' } },
    track: { type: 'paint', group: 'content', label: { key: 'hud:schema.bar.track' } },
    toward: { type: 'choice', group: 'content', choices: HUD_BAR_WAYS, label: { key: 'hud:schema.bar.toward' } },
    segments: {
      type: 'value', group: 'content', min: 1, label: { key: 'hud:schema.bar.segments' },
      note: { key: 'hud:schema.bar.segments.note' },
    },
    gap: { type: 'value', group: 'content', min: 0, label: { key: 'hud:schema.bar.gap' } },
  },
};

const HERO_PART: HudElementTable['hero'] = {
  family: 'menu',
  label: { key: 'hud:schema.part.hero' },
  note: { key: 'hud:schema.part.hero.note' },
  fields: {
    place: {
      type: 'choice', group: 'content', required: true, choices: HUD_HERO_PLACES, default: 'here',
      label: { key: 'hud:schema.hero.place' },
    },
    zoom: { type: 'value', group: 'content', required: true, min: 0, default: 2, label: { key: 'hud:schema.hero.zoom' } },
    facing: { type: 'choice', group: 'content', choices: HUD_SIDES, label: { key: 'hud:schema.hero.facing' } },
    turn: {
      type: 'value', group: 'content', label: { key: 'hud:schema.hero.turn' }, note: { key: 'hud:schema.hero.turn.note' },
    },
    poses: {
      type: 'objects', of: 'pose', group: 'content', label: { key: 'hud:schema.hero.poses' },
      note: { key: 'hud:schema.hero.poses.note' },
    },
  },
};

const CONTROLLER_PART: HudElementTable['controller'] = {
  family: 'menu',
  label: { key: 'hud:schema.part.controller' },
  note: { key: 'hud:schema.part.controller.note' },
  fields: {
    color: {
      type: 'paint', group: 'content', required: true, default: '#ffffff', label: { key: 'hud:schema.state.color' },
    },
    lit: {
      type: 'paint', group: 'content', label: { key: 'hud:schema.controller.lit' },
      note: { key: 'hud:schema.controller.lit.note' },
    },
    width: { type: 'value', group: 'content', min: 0, label: { key: 'hud:schema.link.width' } },
  },
};

const MENU_PARTS: Pick<HudElementTable, 'page' | 'link' | 'bar' | 'hero' | 'snapshot' | 'controller'> = {
  page: {
    family: 'menu',
    label: { key: 'hud:schema.part.page' },
    note: { key: 'hud:schema.part.page.note' },
    fields: {
      level: {
        type: 'integer', group: 'content', min: 0, max: 8, default: 0, label: { key: 'hud:schema.level' },
        note: { key: 'hud:schema.level.note' },
      },
    },
  },
  link: LINK_PART,
  bar: BAR_PART,
  hero: HERO_PART,
  controller: CONTROLLER_PART,
  snapshot: {
    family: 'menu',
    label: { key: 'hud:schema.part.snapshot' },
    note: { key: 'hud:schema.part.snapshot.note' },
    fields: { dim: { type: 'value', group: 'content', min: 0, max: 1, label: { key: 'hud:schema.snapshot.dim' } } },
  },
};

export { MENU_PARTS, POSE_TABLE };
