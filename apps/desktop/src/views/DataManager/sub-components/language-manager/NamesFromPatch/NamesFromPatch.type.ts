/* @layer renderer-components @kind types */
import type { LanguageSet, LanguageSetSummary, PatchNames } from '@rotp/languages';

interface NamesFromPatchProps {
  open: boolean;
  sets: LanguageSetSummary[];
  onClose: () => void;
  onSaved: (id: string) => void;
}

type NamesFromPatchParams = Pick<NamesFromPatchProps, 'open' | 'onSaved'>;

type Compared = { base: LanguageSet; patch: LanguageSet; found: PatchNames };

export type { Compared, NamesFromPatchParams, NamesFromPatchProps };
