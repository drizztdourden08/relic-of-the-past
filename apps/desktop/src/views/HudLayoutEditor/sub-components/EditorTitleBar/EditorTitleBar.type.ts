/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { HudIssue, HudLayout } from '@rotp/hud';

interface EditorTitleBarProps {
  layout: HudLayout;
  dirty: boolean;
  busy: boolean;
  errors: readonly HudIssue[];
  canUndo: boolean;
  canRedo: boolean;
  onBack: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onRename: () => void;
  onSave: () => void;
  onSaveAs: () => void;
  children?: ReactNode;
}

export type { EditorTitleBarProps };
