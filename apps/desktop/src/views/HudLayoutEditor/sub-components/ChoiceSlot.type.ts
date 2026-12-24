/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';

interface ChoiceSlotProps<T extends string> {
  label: string;
  value: unknown;
  choices: readonly T[];
  onChange: (next: T) => void;
  children: ReactNode;
}

export type { ChoiceSlotProps };
