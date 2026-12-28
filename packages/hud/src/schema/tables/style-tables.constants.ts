/* @layer shared-hud @kind constants */
import { HUD_BLENDS, HUD_FRAMES } from '../choices.constants';
import type { HudFrame, HudStretched, HudTexture } from '../../types';
import type { HudFieldDef, HudFieldTable } from '../schema.type';

const ZOOM_FIELD: HudFieldDef = {
  type: 'value', group: 'look', min: 0, default: 1, label: { key: 'hud:schema.style-art.zoom' },
  note: { key: 'hud:schema.style-art.zoom.note' },
};

const FRAME_TABLE: HudFieldTable<HudFrame> = {
  art: {
    type: 'choice', group: 'look', required: true, choices: HUD_FRAMES, default: 'green',
    label: { key: 'hud:schema.frame.art' }, note: { key: 'hud:schema.frame.art.note' },
  },
  size: { type: 'value', group: 'look', min: 0, label: { key: 'hud:schema.frame.size' } },
};

const STRETCHED_TABLE: HudFieldTable<HudStretched> = {
  file: {
    type: 'art', group: 'look', required: true, label: { key: 'hud:schema.style-art.file' },
    note: { key: 'hud:schema.style-art.file.note' },
  },
  zoom: ZOOM_FIELD,
  repeat: { type: 'flag', group: 'look', label: { key: 'hud:schema.stretched.repeat' } },
  cut: {
    type: 'flag', group: 'look', label: { key: 'hud:schema.stretched.cut' }, note: { key: 'hud:schema.stretched.cut.note' },
  },
};

const TEXTURE_TABLE: HudFieldTable<HudTexture> = {
  file: { type: 'art', group: 'look', required: true, label: { key: 'hud:schema.style-art.file' } },
  zoom: ZOOM_FIELD,
  opacity: { type: 'value', group: 'look', min: 0, max: 1, default: 1, label: { key: 'hud:schema.state.opacity' } },
  blend: { type: 'choice', group: 'look', choices: HUD_BLENDS, default: 'normal', label: { key: 'hud:schema.texture.blend' } },
};

export { FRAME_TABLE, STRETCHED_TABLE, TEXTURE_TABLE };
