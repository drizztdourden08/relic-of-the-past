/* @layer renderer-components @kind logic */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import { OPTION_TEXT } from './option-text-key.constants';

const optionTextKey = (name: string): MessageKey => OPTION_TEXT[name] ?? (`stream-views:option.${name}` as MessageKey);

export { optionTextKey };
