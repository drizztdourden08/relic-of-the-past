/* @layer shared-hud @kind constants */
import { MAX_REPEAT_COUNT } from '../../data/expand-limits.constants';
import { HUD_LISTS } from '../choices.constants';
import type { HudList, HudListSort } from '../../types';
import type { HudFieldTable } from '../schema.type';

const SORT_TABLE: HudFieldTable<HudListSort> = {
  id: { type: 'text', group: 'content', required: true, label: { key: 'hud:schema.sort.id' } },
  by: {
    type: 'expr', group: 'content', required: true, default: 'index', label: { key: 'hud:schema.sort.by' },
    note: { key: 'hud:schema.sort.by.note' },
  },
  name: {
    type: 'words', group: 'content', label: { key: 'hud:schema.sort.name' }, note: { key: 'hud:schema.sort.name.note' },
  },
  own: {
    type: 'flag', group: 'content', label: { key: 'hud:schema.sort.own' }, note: { key: 'hud:schema.sort.own.note' },
  },
};

const LIST_TABLE: HudFieldTable<HudList> = {
  from: {
    type: 'choice', group: 'content', required: true, choices: HUD_LISTS, default: 'items',
    label: { key: 'hud:schema.list.from' }, note: { key: 'hud:schema.list.from.note' },
  },
  only: {
    type: 'names', group: 'content', label: { key: 'hud:schema.list.only' }, note: { key: 'hud:schema.list.only.note' },
  },
  apart: {
    type: 'flag', group: 'content', label: { key: 'hud:schema.list.apart' }, note: { key: 'hud:schema.list.apart.note' },
  },
  where: {
    type: 'expr', group: 'when', label: { key: 'hud:schema.list.where' }, note: { key: 'hud:schema.list.where.note' },
  },
  sorts: {
    type: 'objects', of: 'sort', group: 'content', label: { key: 'hud:schema.list.sorts' },
    note: { key: 'hud:schema.list.sorts.note' },
  },
  level: {
    type: 'integer', group: 'content', min: 0, max: 8, label: { key: 'hud:schema.level' },
    note: { key: 'hud:schema.level.note' },
  },
  max: { type: 'integer', group: 'content', min: 1, max: MAX_REPEAT_COUNT, label: { key: 'hud:schema.list.max' } },
};

export { LIST_TABLE, SORT_TABLE };
