/* @layer shared-hud @kind constants */
import type { HudShapePictures } from '../../types';
import type { HudFieldDef, HudFieldTable } from '../schema.type';

const shareField = (label: HudFieldDef['label'], start: number): HudFieldDef => ({
  type: 'value', group: 'content', min: 0, max: 1, default: start, label,
});

const SHAPE_PICTURES_TABLE: HudFieldTable<HudShapePictures> = {
  full: { type: 'art', group: 'content', required: true, label: { key: 'hud:schema.shape-pictures.full' } },
  empty: { type: 'art', group: 'content', label: { key: 'hud:schema.shape-pictures.empty' } },
  from: {
    ...shareField({ key: 'hud:schema.shape-pictures.from' }, 0), note: { key: 'hud:schema.shape-pictures.from.note' },
  },
  to: shareField({ key: 'hud:schema.shape-pictures.to' }, 1),
};

export { SHAPE_PICTURES_TABLE };
