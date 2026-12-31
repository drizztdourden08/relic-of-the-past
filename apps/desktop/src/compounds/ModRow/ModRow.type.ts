/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { IconName } from '@drizztdourden08/tessera/primitives';

interface ModRowNote {
  tone: 'info' | 'warning' | 'danger';
  text: string;
  asks: boolean;
  action: { label: string; run: () => void } | null;
}

interface ModRowButton {
  id: string;
  label: string;
  icon: IconName;
  run: () => void;
  disabled?: boolean;
}

interface ModRowProps {
  name: string;
  byline: string;
  level: string;
  levelNote: string | null;
  description: string;
  adds: string | null;
  notes: readonly ModRowNote[];
  on: boolean;
  disabled: boolean;
  onChange: (on: boolean) => void;
  switchLabel: string;
  asksLabel: string;
  buttons: readonly ModRowButton[];
  handle?: ReactNode;
}

interface ModRowNotesProps {
  notes: readonly ModRowNote[];
}

type ModRowDetailsProps = Pick<ModRowProps, 'levelNote' | 'description' | 'adds' | 'notes' | 'buttons'>;

export type { ModRowButton, ModRowDetailsProps, ModRowNote, ModRowNotesProps, ModRowProps };
