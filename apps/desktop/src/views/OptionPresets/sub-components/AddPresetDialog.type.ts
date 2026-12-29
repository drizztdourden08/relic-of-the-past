/* @layer renderer-components @kind types */
import type { PresetDraft, PresetScope } from '@app/option-presets';

interface AddPresetDialogProps {
  scope: PresetScope;
  onAdd: (preset: PresetDraft) => void;
  onCancel: () => void;
}

export type { AddPresetDialogProps };
