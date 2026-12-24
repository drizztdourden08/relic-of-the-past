/* @layer renderer-lib @kind types */
import type { LanguageSet } from '@rotp/languages';

type KeptCopy = {
  reason: string;
  date: string;
  parts: Pick<LanguageSet, 'dialogue' | 'glossary' | 'nameVariables' | 'names' | 'variables'>;
};

export type { KeptCopy };
