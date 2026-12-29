/* @layer shared-hud @kind constants */
import { HUD_MAP_SIGHTS, HUD_MAP_SIGNS } from '../control-choices.constants';
import type { HudElementTable } from '../schema.type';

const MAP_PART: Pick<HudElementTable, 'map' | 'map-sign'> = {
  map: {
    family: 'art',
    label: { key: 'hud:schema.part.map' },
    note: { key: 'hud:schema.part.map.note' },
    fields: {
      view: {
        type: 'choice', group: 'content', required: true, choices: HUD_MAP_SIGHTS, default: 'around',
        label: { key: 'hud:schema.map.view' },
      },
      reach: {
        type: 'value', group: 'content', min: 0, label: { key: 'hud:schema.map.reach' },
        note: { key: 'hud:schema.map.reach.note' },
      },
      sign: { type: 'value', group: 'content', min: 0, default: 5, label: { key: 'hud:schema.map.sign' } },
      high: { type: 'paint', group: 'content', required: true, default: '#a8a8a8', label: { key: 'hud:schema.map.high' } },
      mid: {
        type: 'paint', group: 'content', required: true, default: '#787878', label: { key: 'hud:schema.map.mid' },
        note: { key: 'hud:schema.map.mid.note' },
      },
      low: {
        type: 'paint', group: 'content', required: true, default: '#545454', label: { key: 'hud:schema.map.low' },
        note: { key: 'hud:schema.map.low.note' },
      },
      step: { type: 'paint', group: 'content', required: true, default: '#3c3c3c', label: { key: 'hud:schema.map.step' } },
      unseen: {
        type: 'paint', group: 'content', label: { key: 'hud:schema.map.unseen' },
        note: { key: 'hud:schema.map.unseen.note' },
      },
      edge: { type: 'paint', group: 'content', label: { key: 'hud:schema.map.edge' } },
      focus: { type: 'paint', group: 'content', label: { key: 'hud:schema.map.focus' } },
      mark: { type: 'paint', group: 'content', required: true, default: '#ffffff', label: { key: 'hud:schema.map.mark' } },
      markEdge: {
        type: 'paint', group: 'content', required: true, default: '#0c130f', label: { key: 'hud:schema.map.mark-edge' },
      },
      hero: { type: 'paint', group: 'content', required: true, default: '#ffe03a', label: { key: 'hud:schema.map.hero' } },
      grid: { type: 'paint', group: 'content', label: { key: 'hud:schema.map.grid' }, note: { key: 'hud:schema.map.grid.note' } },
      glow: { type: 'paint', group: 'content', label: { key: 'hud:schema.map.glow' } },
      door: { type: 'paint', group: 'content', label: { key: 'hud:schema.map.door' } },
      key: { type: 'paint', group: 'content', label: { key: 'hud:schema.map.key' } },
      bigKey: { type: 'paint', group: 'content', label: { key: 'hud:schema.map.big-key' } },
      slat: { type: 'paint', group: 'content', label: { key: 'hud:schema.map.slat' } },
    },
  },
  'map-sign': {
    family: 'art',
    label: { key: 'hud:schema.part.map-sign' },
    note: { key: 'hud:schema.part.map-sign.note' },
    fields: {
      sign: {
        type: 'choice', group: 'content', required: true, choices: HUD_MAP_SIGNS, default: 'chest',
        label: { key: 'hud:schema.map-sign.sign' },
      },
      mark: { type: 'paint', group: 'content', required: true, default: '#ffffff', label: { key: 'hud:schema.map.mark' } },
      markEdge: {
        type: 'paint', group: 'content', required: true, default: '#0c130f', label: { key: 'hud:schema.map.mark-edge' },
      },
    },
  },
};

export { MAP_PART };
