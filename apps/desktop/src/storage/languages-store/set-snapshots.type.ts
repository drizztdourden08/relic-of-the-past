/* @layer renderer-lib @kind types */
import type { LanguageSet } from '@rotp/languages';

type KeptParts = Pick<LanguageSet, 'dialogue' | 'glossary' | 'nameVariables' | 'names' | 'variables'>;

type KeptCopy = {
  reason: string;
  date: string;
  parts: KeptParts;
};

export type { KeptCopy, KeptParts };
