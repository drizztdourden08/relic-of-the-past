/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { LayoutNaming } from '@app/hud-layout-editing/layout-actions.type';

interface LayoutNameDialogProps {
  naming: LayoutNaming;
}

interface NameEntryInput extends Pick<LayoutNaming, 'cancel' | 'confirm' | 'initialName' | 'problemOf'> {
  request: object | null;
}

interface NameDialogProps {
  naming: NameEntryInput;
  title: string;
  message: string;
  confirmLabel: string;
  fieldLabel: string;
  placeholder: string;
  children?: ReactNode;
}

export type { LayoutNameDialogProps, NameDialogProps, NameEntryInput };
