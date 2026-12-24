/* @layer renderer-components @kind types */
import type { HudLayout } from '@rotp/hud';
import type { DraftHistoryApi } from './draft-history';

interface LayoutShelf {
  layouts: readonly HudLayout[];
  refresh: () => Promise<void>;
  rename: (id: string, name: string) => Promise<HudLayout | null>;
  remove: (id: string) => Promise<HudLayout | null>;
}

interface LayoutDraft {
  draft: HudLayout | null;
  apply: DraftHistoryApi['change'];
  step: DraftHistoryApi['step'];
  layouts: readonly HudLayout[];
  refreshLayouts: () => Promise<void>;
  dirty: boolean;
  busy: boolean;
  canUndo: boolean;
  canRedo: boolean;
  undoTo: HudLayout | null;
  redoTo: HudLayout | null;
  undo: () => void;
  redo: () => void;
  setGlyphPack: (glyphPack: string) => void;
  open: (layout: HudLayout) => void;
  save: () => Promise<HudLayout | null>;
  saveAs: (name: string) => Promise<HudLayout | null>;
  renameLayout: (id: string, name: string) => Promise<void>;
  deleteLayout: (id: string) => Promise<void>;
}

export type { LayoutDraft, LayoutShelf };
