/* @layer renderer-components @kind logic */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { Translate } from '../translate.type';

const nameOf = <Value extends string>(
  value: Value, names: Readonly<Record<Value, MessageKey>>, t: Translate,
): string => (Object.hasOwn(names, value) ? t(names[value]) : value);

export { nameOf };
