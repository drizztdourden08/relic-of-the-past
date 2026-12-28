/* @layer renderer-components @kind logic */
import type { RunCardFact } from '@rotp/design';
import { optionCatalog } from '@rotp/randomizer';
import type { OptionDef } from '@rotp/randomizer';
import { SEED_OPTION_KEYS } from '../RunCardDialog.constants';
import type { RunCardWords, SeedOptionValues, TextOf } from '../RunCardDialog.type';

const valueText = (option: OptionDef, values: SeedOptionValues, words: RunCardWords, text: TextOf): string => {
  const value = values[option.key] ?? option.baseline;
  const choice = option.choices?.find((candidate) => candidate.value === value);
  if (choice !== undefined) return text(choice.label);
  if (typeof value !== 'boolean') return String(value);
  return value ? words.on : words.off;
};

const otherChanges = (values: SeedOptionValues): number =>
  optionCatalog.filter(({ key, baseline }) => !SEED_OPTION_KEYS.includes(key) && values[key] !== undefined && String(values[key]) !== String(baseline)).length;

const seedOptionFacts = (values: SeedOptionValues, words: RunCardWords, text: TextOf): RunCardFact[] => {
  const named = SEED_OPTION_KEYS.flatMap((key) => {
    const option = optionCatalog.find((candidate) => candidate.key === key);
    return option === undefined ? [] : [{ label: text(option.displayName), value: valueText(option, values, words, text) }];
  });
  const others = otherChanges(values);
  return others === 0 ? named : [...named, { label: words.changedOptions, value: words.more(others) }];
};

export { seedOptionFacts };
