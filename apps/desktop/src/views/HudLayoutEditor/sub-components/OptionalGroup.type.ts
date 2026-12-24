/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';

interface OptionalGroupProps {
  title: string;
  hint?: string;
  summary?: string;
  swatch?: string;
  isSet: boolean;
  required?: boolean;
  onSet: (on: boolean) => void;
  children: ReactNode;
}

export type { OptionalGroupProps };
