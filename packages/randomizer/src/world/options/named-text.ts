/* @layer shared-game @kind logic */
import { isMessageKey } from '@drizztdourden08/brock-core/i18n';
import { optionText } from './option-text';

const namedText = (key: string, fallback: string): string => {
  if (!isMessageKey(key)) return fallback;
  const text = optionText({ key });
  return text === key ? fallback : text;
};

export { namedText };
