/* @layer renderer-app @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { OptionDef } from '@rotp/randomizer';

const choiceLabelsOf = ({ choices }: OptionDef): Record<string, Text> =>
  Object.fromEntries((choices ?? []).map((choice): [string, Text] => [String(choice.value), choice.label]));

export { choiceLabelsOf };
