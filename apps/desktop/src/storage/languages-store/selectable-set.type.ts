/* @layer renderer-lib @kind types */
import type { LanguageSetSummary } from '@rotp/languages';

type SelectableSet = LanguageSetSummary & { lacksBaseFont: boolean };

export type { SelectableSet };
