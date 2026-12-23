/* @layer shared-hud @kind constants */
import { HUD_FRAMES } from '../choices.constants';
import type { HudFrame } from '../../types';
import type { HudFieldTable } from '../schema.type';

const FRAME_TABLE: HudFieldTable<HudFrame> = {
  art: {
    type: 'choice', group: 'look', required: true, choices: HUD_FRAMES, default: 'green',
    label: { key: 'hud:schema.frame.art' }, note: { key: 'hud:schema.frame.art.note' },
  },
  size: { type: 'value', group: 'look', min: 0, label: { key: 'hud:schema.frame.size' } },
};

export { FRAME_TABLE };
