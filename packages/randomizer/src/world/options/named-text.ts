/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import { optionText } from './option-text';

const namedText = (key: string, fallback: string): string => {
  const text = optionText(msg(key as MessageKey));
  return text === key ? fallback : text;
};

export { namedText };
