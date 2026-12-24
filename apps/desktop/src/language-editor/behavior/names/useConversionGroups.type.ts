/* @layer renderer-components @kind types */
import type { ConversionFilter, SetNames } from '@rotp/design/packs';
import type { ConversionPlan, LanguageSet } from '@rotp/languages';

type ConversionGroupsSource = {
  plan: ConversionPlan | null;
  set: LanguageSet | null;
  names: SetNames;
  accept: Record<string, boolean>;
  forms: Record<string, string>;
  filter: ConversionFilter;
};

export type { ConversionGroupsSource };
