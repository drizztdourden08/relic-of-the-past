/* @layer shared-hud @kind constants */
import { HUD_CONTROL_ALIGNS, HUD_CONTROL_ARRANGES, HUD_CONTROL_HIDES } from '../control-choices.constants';
import { customField } from './custom-field';
import type { HudRupeeRule } from '../../types';
import type { HudElementTable, HudFieldTable } from '../schema.type';

const RUPEE_RULE_TABLE: HudFieldTable<HudRupeeRule> = {
  upTo: { type: 'value', group: 'content', required: true, min: 0, label: { key: 'hud:schema.rupee.up-to' } },
  picture: { type: 'picture', group: 'content', required: true, label: { key: 'hud:schema.rupee.picture' } },
};

const CONTROL_PARTS: Pick<HudElementTable, 'controls' | 'rupee'> = {
  controls: {
    family: 'art',
    label: { key: 'hud:schema.part.controls' },
    note: { key: 'hud:schema.part.controls.note' },
    fields: {
      arrange: {
        type: 'choice', group: 'content', choices: HUD_CONTROL_ARRANGES, default: 'stack',
        label: { key: 'hud:schema.controls.arrange' },
      },
      align: {
        type: 'choice', group: 'content', choices: HUD_CONTROL_ALIGNS, default: 'end',
        label: { key: 'hud:schema.controls.align' },
      },
      hide: {
        type: 'choice', group: 'content', choices: HUD_CONTROL_HIDES, default: 'more',
        label: { key: 'hud:schema.controls.hide' },
      },
      only: {
        type: 'names', group: 'content', label: { key: 'hud:schema.controls.only' },
        note: { key: 'hud:schema.controls.only.note' },
      },
      roomy: {
        type: 'flag', group: 'content', label: { key: 'hud:schema.controls.roomy' },
        note: { key: 'hud:schema.controls.roomy.note' },
      },
      box: {
        type: 'value', group: 'content', min: 1, default: 16, label: { key: 'hud:schema.controls.box' },
        note: { key: 'hud:schema.controls.box.note' },
      },
      step: {
        type: 'value', group: 'content', min: 1, label: { key: 'hud:schema.controls.step' },
        note: { key: 'hud:schema.controls.step.note' },
      },
      dpadStep: { type: 'value', group: 'content', min: 1, label: { key: 'hud:schema.controls.dpad-step' } },
      rowStep: { type: 'value', group: 'content', min: 1, label: { key: 'hud:schema.controls.row-step' } },
      roomWidth: {
        type: 'value', group: 'content', min: 0, label: { key: 'hud:schema.controls.room-width' },
        note: { key: 'hud:schema.controls.room.note' },
      },
      roomHeight: {
        type: 'value', group: 'content', min: 0, label: { key: 'hud:schema.controls.room-height' },
        note: { key: 'hud:schema.controls.room.note' },
      },
      gap: { type: 'value', group: 'content', min: 0, default: 2, label: { key: 'hud:schema.controls.gap' } },
      rowGap: { type: 'value', group: 'content', min: 0, default: 1, label: { key: 'hud:schema.controls.row-gap' } },
      perRow: {
        type: 'value', group: 'content', min: 0, label: { key: 'hud:schema.controls.per-row' },
        note: { key: 'hud:schema.controls.per-row.note' },
      },
      button: customField({ key: 'hud:schema.controls.button' }, true),
      faceGround: customField({ key: 'hud:schema.controls.face-ground' }),
      dpadGround: customField({ key: 'hud:schema.controls.dpad-ground' }),
    },
  },
  rupee: {
    family: 'art',
    label: { key: 'hud:schema.part.rupee' },
    note: { key: 'hud:schema.part.rupee.note' },
    fields: {
      rules: {
        type: 'objects', of: 'rupee-rule', group: 'content', label: { key: 'hud:schema.rupee.rules' },
        note: { key: 'hud:schema.rupee.rules.note' },
      },
      outline: {
        type: 'flag', group: 'content', label: { key: 'hud:schema.sprite.outline' },
        note: { key: 'hud:schema.sprite.outline.note' },
      },
    },
  },
};

export { CONTROL_PARTS, RUPEE_RULE_TABLE };
