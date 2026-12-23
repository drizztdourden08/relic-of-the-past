/* @layer renderer-components @kind types */
import type { HudLayout } from '@rotp/hud';

type NamingRequest = { mode: 'save-as' } | { mode: 'rename'; layout: HudLayout };

interface LayoutNaming {
  request: NamingRequest | null;
  initialName: string;
  problemOf: (name: string) => string | null;
  askSaveAs: () => void;
  askRename: (layout: HudLayout) => void;
  confirm: (name: string) => void;
  cancel: () => void;
}

interface LayoutActions {
  naming: LayoutNaming;
  save: () => Promise<boolean>;
  open: (layout: HudLayout) => void;
  remove: (layout: HudLayout) => void;
  leave: () => void;
}

interface LeaveGuardInput {
  dirty: boolean;
  save: () => Promise<boolean>;
}

interface EditorKeysInput {
  undo: () => void;
  redo: () => void;
  save: () => void;
}

export type { EditorKeysInput, LayoutActions, LayoutNaming, LeaveGuardInput, NamingRequest };
