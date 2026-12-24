/* @layer renderer-components @kind logic */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { Translate } from '../translate.type';
import type { NamedOption } from './named-options.type';

const namedOptions = <Value extends string>(
  values: readonly Value[], names: Readonly<Record<Value, MessageKey>>, t: Translate,
): NamedOption<Value>[] => values.map((value) => ({ value, label: t(names[value]) }));

export { namedOptions };
