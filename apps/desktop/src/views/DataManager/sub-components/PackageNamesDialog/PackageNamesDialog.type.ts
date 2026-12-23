/* @layer renderer-components @kind types */
import type { LanguageSetSummary } from '@rotp/languages';

interface PackageNamesDialogProps {
  open: boolean;
  sets: LanguageSetSummary[];
  initialSetId: string | null;
  onClose: () => void;
  onSaved: (id: string) => void;
}

export type { PackageNamesDialogProps };
