/* @layer renderer-components @kind logic */
import { TYPE_NAMES } from './type-name.constants';
import type { Translate } from '@app/hud-layout-editing/translate.type';

const typeName = (t: Translate, type: string): string => {
  const key = TYPE_NAMES[type];
  return key ? t(key) : type;
};

export { typeName };
