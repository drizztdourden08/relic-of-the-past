/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';

interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (next: string) => void;
  hint?: ReactNode;
  disabled?: boolean;
  plain?: boolean;
}

export type { ColorFieldProps };
