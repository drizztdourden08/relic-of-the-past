/* @layer renderer-components @kind logic */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { SelectOption } from '@drizztdourden08/tessera/primitives';
import type { OptionValue, RouteOption } from '@rotp/stream-views';
import { layoutLabel } from '@app/hud-layout-editing/layout-label';
import { COLOR_PRESETS, LAYOUT_ID_SHAPE } from '../StreamViews.constants';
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
  ...layouts.filter(({ id }) => LAYOUT_ID_SHAPE.test(id)).map((layout) => ({ value: layout.id, label: layoutLabel(layout, t) })),
];

const choicesOf = (option: RouteOption, current: OptionValue, context: ChoiceContext): SelectOption[] | null => {
  if (option.kind === 'choice') return option.values.map((value) => ({ value, label: context.t(`stream-views:option.${option.key}.${value}` as MessageKey) }));
  if (option.kind === 'color') return colorChoices(current, context);
  if (option.kind === 'name') return layoutChoices(context);
  if (option.kind === 'number' && option.key === 'scale') return scaleChoices(option.min, option.max, context);
  return null;
};

export { choicesOf };
