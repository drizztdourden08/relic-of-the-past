/* @layer shared-hud @kind constants */
import { HUD_SCROLLS } from '../choices.constants';
import { customField } from './custom-field';
import type { HudBox, HudFlexContainer, HudGridContainer, HudRingContainer } from '../../types/hud-node';
import type { HudFieldTable } from '../schema.type';

type OwnFields<T> = Omit<T, keyof HudBox | 'kind' | 'layout'>;

type SharedFields = Pick<HudFlexContainer, 'gap' | 'guide' | 'scroll' | 'children'>;

const SHARED_TABLE: HudFieldTable<SharedFields> = {
  gap: customField({ key: 'hud-editor:layout-settings.label.gap' }),
  guide: customField({ key: 'hud-editor:layout-settings.label.overlay' }),
  children: customField({ key: 'hud-editor:panel.outline' }, true),
  scroll: {
    type: 'choice', group: 'content', choices: HUD_SCROLLS, label: { key: 'hud:schema.container.scroll' },
    note: { key: 'hud:schema.container.scroll.note' },
  },
};

const FLEX_TABLE: HudFieldTable<OwnFields<HudFlexContainer>> = {
  ...SHARED_TABLE,
  direction: customField({ key: 'hud-editor:direction-control.label.direction' }, true),
  justify: customField({ key: 'hud-editor:layout-section.title.alignment' }),
  align: customField({ key: 'hud-editor:layout-section.title.alignment' }),
  wrap: customField({ key: 'hud-editor:flow-settings.text.wrap' }),
};

const GRID_TABLE: HudFieldTable<OwnFields<HudGridContainer>> = {
  ...SHARED_TABLE,
  columns: customField({ key: 'hud-editor:lattice.kind.column' }, true),
  rows: customField({ key: 'hud-editor:lattice.kind.row' }),
  justifyItems: customField({ key: 'hud-editor:layout-section.title.alignment' }),
  alignItems: customField({ key: 'hud-editor:layout-section.title.alignment' }),
};

const RING_TABLE: HudFieldTable<OwnFields<HudRingContainer>> = {
  ...SHARED_TABLE,
  start: {
    type: 'value', group: 'content', default: 0, label: { key: 'hud:schema.ring.start' },
    note: { key: 'hud:schema.ring.start.note' },
  },
  sweep: {
    type: 'value', group: 'content', default: 360, label: { key: 'hud:schema.ring.sweep' },
    note: { key: 'hud:schema.ring.sweep.note' },
  },
};

export { FLEX_TABLE, GRID_TABLE, RING_TABLE };
