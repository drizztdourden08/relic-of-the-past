/* @layer renderer-components @kind types */
import type { HudLayout } from '@rotp/hud';

interface DraftHistory {
  past: readonly HudLayout[];
  present: HudLayout | null;
  future: readonly HudLayout[];
  stamp: number;
}

type HistoryStep = 'undo' | 'redo';

interface StepOptions { joinsNext?: boolean }

interface DraftHistoryApi {
  doc: HudLayout | null;
  canUndo: boolean;
  canRedo: boolean;
  undoTo: HudLayout | null;
  redoTo: HudLayout | null;
  change: (edit: (doc: HudLayout) => HudLayout) => void;
  step: (edit: (doc: HudLayout) => HudLayout, options?: StepOptions) => void;
  open: (doc: HudLayout | null) => void;
  settle: (edit: (doc: HudLayout) => HudLayout) => void;
  undo: () => void;
  redo: () => void;
}

export type { DraftHistory, DraftHistoryApi, HistoryStep, StepOptions };
