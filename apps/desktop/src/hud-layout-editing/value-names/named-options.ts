/* @layer renderer-components @kind logic */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { Translate } from '../translate.type';
import type { NamedOption } from './named-options.type';
import type { Names } from './value-names.type';

const namedOptions = <Value extends string>(
  values: readonly Value[], names: Names<Value>, t: Translate,
): NamedOption<Value>[] => values.map((value) => {
  const key: MessageKey = names[value];
  return { value, label: t(key) };
});

export { namedOptions };
