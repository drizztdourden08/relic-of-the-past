/* @layer renderer-components @kind types */
import type { IconName } from '@drizztdourden08/tessera/primitives';

interface ModRowNote {
  tone: 'info' | 'warning' | 'danger';
  text: string;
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
  levelNote: string;
  description: string;
  adds: string | null;
  place: string | null;
  notes: readonly ModRowNote[];
  on: boolean;
  disabled: boolean;
  onChange: (on: boolean) => void;
  switchLabel: string;
  buttons: readonly ModRowButton[];
}

export type { ModRowButton, ModRowNote, ModRowProps };
