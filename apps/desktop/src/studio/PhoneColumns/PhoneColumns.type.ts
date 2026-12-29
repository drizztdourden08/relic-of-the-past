/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { ToolGroup } from '@drizztdourden08/tessera/primitives';

interface PhoneColumn<T extends string> {
  id: T;
  title: string;
  tools?: readonly ToolGroup[];
  content: ReactNode;
}

interface PhoneColumnsProps<T extends string> {
  label: string;
  columns: readonly PhoneColumn<T>[];
  column: T;
  onColumn: (column: T) => void;
  banner?: ReactNode;
}

export type { PhoneColumn, PhoneColumnsProps };
