/* @layer renderer-components @kind types */
import type { ConversionFilter } from '@rotp/design/packs';
import type { ConversionPlan, LanguageSet } from '@rotp/languages';

type ConversionRowsSource = {
  plan: ConversionPlan | null;
  set: LanguageSet | null;
  accept: Record<string, boolean>;
  forms: Record<string, string>;
  filter: ConversionFilter;
};

export type { ConversionRowsSource };
