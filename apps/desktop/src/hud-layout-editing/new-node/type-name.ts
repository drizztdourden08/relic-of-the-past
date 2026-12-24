/* @layer renderer-components @kind logic */
import { HUD_ELEMENT_KINDS } from '@rotp/hud';
import { TYPE_LABELS } from './type-name.constants';
import type { Translate } from '@app/hud-layout-editing/translate.type';

const typeName = (t: Translate, type: string): string => {
  const key = TYPE_LABELS[type] ?? HUD_ELEMENT_KINDS.find((kind) => kind.type === type)?.label.key;
  return key ? t(key) : type;
};

export { typeName };
