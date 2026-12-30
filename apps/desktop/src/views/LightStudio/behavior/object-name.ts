/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { OBJECT_NAMES } from './object-name.constants';

const objectName = (name: string, t: I18n['t']): string => {
  const key = OBJECT_NAMES[name];
  return key === undefined ? name : t(key);
};

export { objectName };
