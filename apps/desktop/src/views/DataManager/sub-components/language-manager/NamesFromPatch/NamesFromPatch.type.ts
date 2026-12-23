/* @layer renderer-components @kind types */
import type { LanguageSetSummary } from '@rotp/languages';

interface NamesFromPatchProps {
  open: boolean;
  sets: LanguageSetSummary[];
  onClose: () => void;
  onSaved: (id: string) => void;
}

type NamesFromPatchParams = Pick<NamesFromPatchProps, 'open' | 'onSaved'>;

export type { NamesFromPatchParams, NamesFromPatchProps };
