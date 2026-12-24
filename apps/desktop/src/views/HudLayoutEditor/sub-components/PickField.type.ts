/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';

interface PickChoice { value: string; label: string; description?: string }

interface PickFieldProps {
  label: string;
  hint?: ReactNode;
  value: string | undefined;
  choices: readonly PickChoice[];
  standard?: string;
  required?: boolean;
  onChange: (next: string | undefined) => void;
}

export type { PickChoice, PickFieldProps };
