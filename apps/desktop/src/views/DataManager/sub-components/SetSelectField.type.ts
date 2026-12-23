/* @layer renderer-components @kind types */
import type { LanguageSetSummary } from '@rotp/languages';

interface SetSelectFieldProps {
  label: string;
  hint?: string;
  value: string | null;
  sets: readonly LanguageSetSummary[];
  onChange: (id: string | null) => void;
}

export type { SetSelectFieldProps };
