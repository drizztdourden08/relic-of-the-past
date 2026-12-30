/* @layer shared-hud @kind constants */
import { HUD_PRESSES } from '../choices.constants';
import { customField } from './custom-field';
import type { HudElementTable } from '../schema.type';

const SHAPE_PART: HudElementTable['shape'] = {
  family: 'art',
  label: { key: 'hud-editor:shape-content.label.shape' },
  fields: {
    shape: customField({ key: 'hud-editor:shape-content.label.shape' }, true),
    fill: customField({ key: 'hud-editor:shape-content.label.fill' }, true),
    armor: customField({ key: 'hud-editor:shape-content.label.armor' }),
    bands: customField({ key: 'hud-editor:shape-content.label.bands' }),
    look: customField({ key: 'hud-editor:shape-content.label.look' }),
    outline: customField({ key: 'hud-editor:shape-outline.label' }),
    colors: customField({ key: 'hud-editor:shape-color.fill' }),
    pictures: customField({ key: 'hud-editor:shape-look.picture' }),
  },
};

const TEXT_PART: HudElementTable['text'] = {
  family: 'text',
  label: { key: 'hud-editing:toolbar.text' },
  fields: {
    value: customField({ key: 'hud-editor:text-value-field.label.value' }, true),
    format: customField({ key: 'hud-editor:text-format-fields.label.digits' }),
    face: customField({ key: 'hud-editor:text-face-fields.label.face' }, true),
    color: customField({ key: 'hud-editor:text-content.label.colour' }),
    stroke: customField({ key: 'hud-editor:text-stroke-fields.label.stroke' }),
    underline: customField({ key: 'hud-editor:text-stroke-fields.label.underline' }),
    align: customField({ key: 'hud-editor:text-content.label.align' }),
    tracking: customField({ key: 'hud-editor:text-content.label.tracking' }),
    letterCase: {
      type: 'choice', group: 'content', label: { key: 'hud:schema.text.letter-case' },
      choices: [
        { value: 'upper', label: { key: 'hud:schema.letter-case.upper' } },
        { value: 'small-caps', label: { key: 'hud:schema.letter-case.small-caps' } },
      ],
    },
    slant: { type: 'flag', group: 'content', label: { key: 'hud:schema.text.slant' } },
    even: {
      type: 'flag', group: 'content', label: { key: 'hud:schema.text.even' }, note: { key: 'hud:schema.text.even.note' },
    },
    wrap: {
      type: 'flag', group: 'content', label: { key: 'hud:schema.text.wrap' }, note: { key: 'hud:schema.text.wrap.note' },
    },
    lines: {
      type: 'value', group: 'content', min: 1, label: { key: 'hud:schema.text.lines' },
      note: { key: 'hud:schema.text.lines.note' },
    },
  },
};

const PLAY_PARTS: Pick<
  HudElementTable,
  'glyph' | 'slot' | 'sprite' | 'spacer' | 'text' | 'button' | 'shape' | 'countdown' | 'repeat' | 'switch' | 'part'
> = {
  part: {
    family: 'logic',
    label: { key: 'hud:schema.part.part' },
    note: { key: 'hud:schema.part.part.note' },
    fields: {
      name: customField({ key: 'hud:schema.part-use.name' }, true),
      with: customField({ key: 'hud:schema.part-use.with' }),
    },
  },
  glyph: {
    family: 'art',
    label: { key: 'hud-editor:insert-menus.label.glyph' },
    fields: {
      position: customField({ key: 'hud-editor:glyph-content.label.control' }),
      slot: customField({ key: 'hud-editor:glyph-content.label.slot' }),
      pack: customField({ key: 'hud-editor:glyph-pack-picker.aria.glyph-pack' }),
      press: {
        type: 'choice', group: 'content', choices: HUD_PRESSES, label: { key: 'hud:schema.glyph.press' },
        note: { key: 'hud:schema.glyph.press.note' },
      },
      tap: {
        type: 'choice', group: 'content', choices: HUD_PRESSES, label: { key: 'hud:schema.glyph.tap' },
        note: { key: 'hud:schema.glyph.tap.note' },
      },
      live: {
        type: 'flag', group: 'content', label: { key: 'hud:schema.glyph.live' }, note: { key: 'hud:schema.glyph.live.note' },
      },
    },
  },
  slot: {
    family: 'art',
    label: { key: 'hud-editor:insert-menus.label.slot' },
    fields: { index: customField({ key: 'hud-editor:slot-content.label.slot' }, true) },
  },
  sprite: {
    family: 'art',
    label: { key: 'hud-editor:insert-menus.label.sprite' },
    fields: {
      file: customField({ key: 'hud-editor:paint-body.label.file' }, true),
      box: customField({ key: 'hud-editor:box-model-field.label.box' }),
      outline: {
        type: 'flag', group: 'content', label: { key: 'hud:schema.sprite.outline' },
        note: { key: 'hud:schema.sprite.outline.note' },
      },
    },
  },
  spacer: { family: 'logic', label: { key: 'hud-editing:toolbar.spacer' }, fields: {} },
  text: TEXT_PART,
  button: {
    family: 'art',
    label: { key: 'hud-editing:toolbar.button' },
    fields: {
      bind: customField({ key: 'hud-editor:button-states-editor.label.binds-to' }, true),
      states: customField({ key: 'hud-editor:button-states-editor.label.states' }, true),
    },
  },
  shape: SHAPE_PART,
  countdown: {
    family: 'art',
    label: { key: 'hud-editing:toolbar.countdown' },
    fields: {
      variant: customField({ key: 'hud-editor:countdown-content.label.pie' }),
      bare: {
        type: 'flag', group: 'content', label: { key: 'hud:schema.countdown.bare' }, note: { key: 'hud:schema.countdown.bare.note' },
      },
    },
  },
  repeat: {
    family: 'logic',
    label: { key: 'hud-editing:toolbar.repeat' },
    fields: {
      count: customField({ key: 'hud-editor:repeat-content.label.count' }),
      list: {
        type: 'object', of: 'list', group: 'content', label: { key: 'hud:schema.repeat.list' },
        note: { key: 'hud:schema.repeat.list.note' },
      },
      item: customField({ key: 'hud-editor:repeat-content.label.item' }),
      child: customField({ key: 'hud-editor:repeat-content.label.child' }, true),
    },
  },
  switch: {
    family: 'logic',
    label: { key: 'hud-editing:toolbar.switch' },
    fields: {
      cases: customField({ key: 'hud-editing:toolbar.switch' }, true),
      otherwise: customField({ key: 'hud-editor:case-list-editor.text.otherwise' }),
    },
  },
};

export { PLAY_PARTS };
