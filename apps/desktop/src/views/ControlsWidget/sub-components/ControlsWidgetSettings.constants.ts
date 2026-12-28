/* @layer renderer-widgets @kind constants */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SegmentOption } from '@drizztdourden08/tessera/primitives';
import type { CompactLine, CompactShown, ControlsView, KeyboardShown } from '../ControlsWidget.type';

const viewOptions = (t: I18n['t']): SegmentOption<ControlsView>[] => [
  { value: 'mapping', icon: 'list', hint: { label: t('widgets:controls.view.mapping'), description: t('widgets:controls.view.mapping.description') } },
  {
    value: 'controller', icon: 'gamepad-2',
    hint: { label: t('widgets:controls.view.controller'), description: t('widgets:controls.view.controller.description') },
  },
  {
    value: 'compact', icon: 'layout-grid',
    hint: { label: t('widgets:controls.view.compact'), description: t('widgets:controls.view.compact.description') },
  },
];

const lineOptions = (t: I18n['t']): SegmentOption<CompactLine>[] => [
  { value: 'column', icon: 'rows-3', hint: { label: t('widgets:controls.line.column'), description: t('widgets:controls.line.column.description') } },
  { value: 'row', icon: 'columns-3', hint: { label: t('widgets:controls.line.row'), description: t('widgets:controls.line.row.description') } },
  { value: 'grid', icon: 'layout-grid', hint: { label: t('widgets:controls.line.grid'), description: t('widgets:controls.line.grid.description') } },
];

const shownOptions = (t: I18n['t']): SegmentOption<CompactShown>[] => [
  { value: 'pressed', label: t('widgets:controls.shown.pressed') },
  { value: 'all', label: t('widgets:controls.shown.all') },
];

const keyboardOptions = (t: I18n['t']): SegmentOption<KeyboardShown>[] => [
  { value: 'used', label: t('widgets:controls.keys.used') },
  { value: 'full', label: t('widgets:controls.keys.full') },
];

export { keyboardOptions, lineOptions, shownOptions, viewOptions };
