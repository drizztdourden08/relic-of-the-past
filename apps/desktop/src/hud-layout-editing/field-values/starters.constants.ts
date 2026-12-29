/* @layer renderer-components @kind constants */
import type { HudField, HudFieldType } from '@rotp/hud';
import type { LayoutRefs } from '../layout-refs';

const STARTERS: Partial<Record<HudFieldType, (field: HudField, refs: LayoutRefs) => unknown>> = {
  action: (field) => ({ do: field.default ?? 'close' }),
  choice: (field) => field.default ?? field.choices?.[0]?.value,
  expr: (field) => field.default ?? '1',
  flag: (field) => field.default ?? true,
  integer: (field) => field.default ?? field.min ?? 0,
  'list-ref': (field) => field.default ?? 'items',
  'menu-choice': (_field, refs) => refs.choices[0]?.id ?? '',
  numbers: () => [1, 2],
  node: (_field, refs) => refs.nodes[0]?.id ?? '',
  objects: () => [],
  page: (_field, refs) => refs.pages[0]?.id ?? '',
  panel: (_field, refs) => refs.panels[0]?.id ?? '',
  paint: (field) => field.default ?? '#ffffff',
  value: (field) => field.default ?? field.min ?? 0,
};

export { STARTERS };
