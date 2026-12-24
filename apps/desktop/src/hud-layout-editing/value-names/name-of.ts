/* @layer renderer-components @kind logic */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { Translate } from '../translate.type';
import type { Names } from './value-names.type';

const nameOf = <Value extends string>(value: Value, names: Names<Value>, t: Translate): string => {
  if (!Object.hasOwn(names, value)) return value;
  const key: MessageKey = names[value];
  return t(key);
};

export { nameOf };
