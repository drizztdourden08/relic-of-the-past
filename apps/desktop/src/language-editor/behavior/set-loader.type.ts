/* @layer renderer-components @kind types */
import type { LanguageSet } from '@rotp/languages';

type SetLoaderParams = {
  id: string | null;
  readOnly: boolean;
  reset: (loaded: LanguageSet | null) => void;
};

export type { SetLoaderParams };
