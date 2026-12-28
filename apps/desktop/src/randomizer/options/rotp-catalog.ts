/* @layer renderer-app @kind logic */
import { optionCatalog, optionText } from '@rotp/randomizer';
import type { OptionCatalog } from '@drizztdourden08/brock-randomizer';
import { choiceLabelsOf } from './choice-labels-of';

const rotpCatalog: OptionCatalog = optionCatalog.map((option) => ({
  key: option.key,
  get label() {
    return optionText(option.displayName);
  },
  default: option.baseline,
  frozen: option.locked,
  hint: option.description,
  choiceLabels: choiceLabelsOf(option),
}));

export { rotpCatalog };
