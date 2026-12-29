/* @layer renderer-components @kind types */
import type { RuleChoice } from '@app/hide-draft';
import type { RulesFormProps } from '../HideAndSeek.type';

interface RuleSelectProps extends RulesFormProps {
  choice: RuleChoice;
}

export type { RuleSelectProps };
