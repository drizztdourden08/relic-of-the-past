/* @layer renderer-components @kind types */
import type { ChangeRequest } from '@rotp/game-core';
import type { FillMode, PresetPlan, SavePreset } from '@rotp/navigation';

interface PresetPickerProps {
  open: boolean;
  block: Uint8Array;
  onApply: (change: ChangeRequest) => void;
  onClose: () => void;
}

interface PresetRow {
  id: string;
  name: string;
  groupName: string;
  preset: SavePreset;
}

interface RefusedLine {
  id: string;
  text: string;
}

interface PlanSummary {
  items: readonly string[];
  dungeons: readonly string[];
  story: readonly string[];
  marked: number;
  refused: readonly RefusedLine[];
}

interface PresetChoice {
  selectedId: string | null;
  mode: FillMode;
  fresh: boolean;
  keep: boolean;
}

interface PresetPick extends PresetChoice {
  row: PresetRow | null;
  plan: PresetPlan | null;
  select: (id: string) => void;
  setMode: (mode: FillMode) => void;
  setFresh: (fresh: boolean) => void;
  setKeep: (keep: boolean) => void;
}

interface PresetPreviewProps {
  pick: PresetPick;
  row: PresetRow;
  plan: PresetPlan;
}

interface PresetFactsProps {
  summary: PlanSummary;
}

interface NameTagsProps {
  title: string;
  names: readonly string[];
  tone: 'success' | 'warning';
}

interface PresetOptionsProps {
  fresh: boolean;
  keep: boolean;
  onFresh: (fresh: boolean) => void;
  onKeep: (keep: boolean) => void;
}

export type {
  NameTagsProps, PlanSummary, PresetChoice, PresetFactsProps, PresetOptionsProps, PresetPick, PresetPickerProps, PresetPreviewProps,
  PresetRow, RefusedLine,
};
