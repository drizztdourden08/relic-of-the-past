/* @layer renderer-components @kind logic */
import type { SelectOption } from '@drizztdourden08/tessera/primitives';
import type { OptionValue, RouteOption } from '@rotp/stream-views';
import { isLargeLayout } from '@rotp/hud';
import { layoutLabel } from '@app/hud-layout-editing/layout-label';
import { KEYBOARD_KEY } from '@app/input-display';
import { ACTIVE_DEVICE, COLOR_PRESETS, LAYOUT_ID_SHAPE } from '../StreamViews.constants';
import { optionTextKey } from './option-text-key';
import type { ChoiceContext } from '../StreamViews.type';

const scaleChoices = (min: number, max: number, { t }: ChoiceContext): SelectOption[] =>
  Array.from({ length: max - min + 1 }, (_, index) => min + index).map((count) => ({
    value: String(count),
    label: count === 0 ? t('stream-views:option.scale.auto') : t('stream-views:option.scale.times', { count }),
  }));

const colorChoices = (current: OptionValue, { t }: ChoiceContext): SelectOption[] => {
  const presets = COLOR_PRESETS.map(({ value, label }) => ({ value, label: t(label) }));
  const known = COLOR_PRESETS.some(({ value }) => value === current);
  return known ? presets : [...presets, { value: String(current), label: t('stream-views:option.bg.custom') }];
};

const layoutChoices = ({ t, layouts }: ChoiceContext): SelectOption[] => [
  { value: '', label: t('stream-views:option.layout.app') },
  ...layouts.filter(({ id }) => LAYOUT_ID_SHAPE.test(id) && !isLargeLayout(id)).map((layout) => ({ value: layout.id, label: layoutLabel(layout, t) })),
];

const deviceChoices = (current: OptionValue, { t, pads }: ChoiceContext): SelectOption[] => {
  const known = [
    { value: ACTIVE_DEVICE, label: t('widgets:controls.device.active') },
    { value: KEYBOARD_KEY, label: t('widgets:controls.keyboard') },
    ...pads.map(({ key, name }) => ({ value: key, label: name })),
  ];
  return known.some(({ value }) => value === current) ? known : [...known, { value: String(current), label: String(current) }];
};

const columnChoices = (max: number, { t }: ChoiceContext): SelectOption[] =>
  Array.from({ length: max + 1 }, (_, count) => ({ value: String(count), label: count === 0 ? t('stream-views:option.scale.auto') : String(count) }));

const choicesOf = (option: RouteOption, current: OptionValue, context: ChoiceContext): SelectOption[] | null => {
  const { key } = option;
  if (option.kind === 'choice') return option.values.map((value) => ({ value, label: context.t(optionTextKey(`${key}.${value}`)) }));
  if (option.kind === 'color') return colorChoices(current, context);
  if (option.kind === 'name') return key === 'device' ? deviceChoices(current, context) : layoutChoices(context);
  if (option.kind === 'number' && key === 'scale') return scaleChoices(option.min, option.max, context);
  if (option.kind === 'number' && key === 'columns') return columnChoices(option.max, context);
  return null;
};

export { choicesOf };
