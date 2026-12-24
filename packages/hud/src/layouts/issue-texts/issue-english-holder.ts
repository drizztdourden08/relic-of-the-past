/* @layer shared-hud @kind logic */
import { asJson } from './as-json';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const keyAndValues = (text: Text): string => {
  if (typeof text === 'string') return text;
  return text.values ? `${text.key} ${asJson(text.values)}` : text.key;
};

const issueEnglishHolder: { resolve: (text: Text) => string } = { resolve: keyAndValues };

export { issueEnglishHolder };
