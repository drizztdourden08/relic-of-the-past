/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RuleChoice } from './hide-draft.type';
import { VALUE_TEXTS } from './value-texts.constants';

const ruleValueText = ({ id, shows }: RuleChoice, value: string, t: I18n['t']): string => VALUE_TEXTS[shows](id, value, t);

export { ruleValueText };
