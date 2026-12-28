/* @layer renderer-components @kind types */
import type { LanguageSetSummary } from '@rotp/languages';

type LanguageLock = 'japanese-font' | 'base-font';

type LanguageSource = LanguageSetSummary['origin'] | 'hookshop';

interface ProfileLanguage {
  code: string;
  name: string;
  base: string;
  source: LanguageSource;
  lock: LanguageLock | null;
}

export type { LanguageLock, LanguageSource, ProfileLanguage };
