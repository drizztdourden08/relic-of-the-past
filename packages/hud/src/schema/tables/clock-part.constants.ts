/* @layer shared-hud @kind constants */
import { HUD_CLOCK_LOOKS } from '../control-choices.constants';
import type { HudElementTable } from '../schema.type';

const CLOCK_PART: Pick<HudElementTable, 'clock'> = {
  clock: {
    family: 'art',
    label: { key: 'hud:schema.part.clock' },
    note: { key: 'hud:schema.part.clock.note' },
    fields: {
      look: {
        type: 'choice', group: 'content', required: true, choices: HUD_CLOCK_LOOKS, default: 'dial', label: { key: 'hud:schema.clock.look' },
      },
      day: { type: 'paint', group: 'content', required: true, default: '#ffffff', label: { key: 'hud:schema.clock.day' } },
      dusk: { type: 'paint', group: 'content', required: true, default: '#f08038', label: { key: 'hud:schema.clock.dusk' } },
      haze: { type: 'paint', group: 'content', label: { key: 'hud:schema.clock.haze' }, note: { key: 'hud:schema.clock.haze.note' } },
      night: { type: 'paint', group: 'content', required: true, default: '#5a6478', label: { key: 'hud:schema.clock.night' } },
      sun: { type: 'paint', group: 'content', required: true, default: '#f5ee8c', label: { key: 'hud:schema.clock.sun' } },
      moon: { type: 'paint', group: 'content', required: true, default: '#dfe6f2', label: { key: 'hud:schema.clock.moon' } },
      line: {
        type: 'paint', group: 'content', required: true, default: '#f5ee8c', label: { key: 'hud:schema.clock.line' },
        note: { key: 'hud:schema.clock.line.note' },
      },
    },
  },
};

export { CLOCK_PART };
