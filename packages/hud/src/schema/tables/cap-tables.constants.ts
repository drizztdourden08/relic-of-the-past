/* @layer shared-hud @kind constants */
import { HUD_CONTROLLERS } from '../control-choices.constants';
import type { HudCap, HudCapColor, HudCapLetter, HudShapePictures } from '../../types';
import type { HudFieldDef, HudFieldTable } from '../schema.type';

const EDGE_FIELD: HudFieldDef = { type: 'paint', group: 'look', label: { key: 'hud:schema.cap.edge' } };

const shareField = (label: HudFieldDef['label'], start: number): HudFieldDef => ({
  type: 'value', group: 'look', min: 0, max: 1, default: start, label,
});

const CAP_COLOR_TABLE: HudFieldTable<HudCapColor> = {
  on: {
    type: 'choice', group: 'look', required: true, choices: HUD_CONTROLLERS, default: 'xbox',
    label: { key: 'hud:schema.cap-color.on' },
  },
  at: {
    type: 'text', group: 'look', required: true, default: 'SOUTH', label: { key: 'hud:schema.cap-color.at' },
    note: { key: 'hud:schema.cap-color.at.note' },
  },
  color: { type: 'paint', group: 'look', required: true, label: { key: 'hud:schema.cap.color' } },
};

const CAP_LETTER_TABLE: HudFieldTable<HudCapLetter> = {
  color: { type: 'paint', group: 'look', default: '#ffffff', label: { key: 'hud:schema.cap.color' } },
  edge: EDGE_FIELD,
  size: { type: 'value', group: 'look', min: 0, default: 1, label: { key: 'hud:schema.cap-letter.size' } },
  x: {
    type: 'value', group: 'look', default: 0, label: { key: 'hud:schema.cap-letter.x' },
    note: { key: 'hud:schema.cap-letter.move.note' },
  },
  y: { type: 'value', group: 'look', default: 0, label: { key: 'hud:schema.cap-letter.y' } },
};

const CAP_TABLE: HudFieldTable<HudCap> = {
  color: {
    type: 'paint', group: 'look', label: { key: 'hud:schema.cap.color' }, note: { key: 'hud:schema.cap.color.note' },
  },
  colors: {
    type: 'objects', of: 'cap-color', group: 'look', label: { key: 'hud:schema.cap.colors' },
    note: { key: 'hud:schema.cap.colors.note' },
  },
  letter: { type: 'object', of: 'cap-letter', group: 'look', label: { key: 'hud:schema.cap.letter' } },
  edge: EDGE_FIELD,
  edgeWidth: { type: 'value', group: 'look', min: 0, default: 0.5, label: { key: 'hud:schema.cap.edge-width' } },
  light: shareField({ key: 'hud:schema.cap.light' }, 0.35),
  shade: shareField({ key: 'hud:schema.cap.shade' }, 0.35),
  pressed: { ...shareField({ key: 'hud:schema.cap.pressed' }, 0), note: { key: 'hud:schema.cap.pressed.note' } },
};

const SHAPE_PICTURES_TABLE: HudFieldTable<HudShapePictures> = {
  full: { type: 'art', group: 'content', required: true, label: { key: 'hud:schema.shape-pictures.full' } },
  empty: { type: 'art', group: 'content', label: { key: 'hud:schema.shape-pictures.empty' } },
  from: {
    ...shareField({ key: 'hud:schema.shape-pictures.from' }, 0), group: 'content',
    note: { key: 'hud:schema.shape-pictures.from.note' },
  },
  to: { ...shareField({ key: 'hud:schema.shape-pictures.to' }, 1), group: 'content' },
};

export { CAP_COLOR_TABLE, CAP_LETTER_TABLE, CAP_TABLE, SHAPE_PICTURES_TABLE };
