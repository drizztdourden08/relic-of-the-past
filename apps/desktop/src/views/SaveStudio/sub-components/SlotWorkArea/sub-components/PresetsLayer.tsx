/* @layer renderer-components @kind component */
import { PresetPicker } from '../../PresetPicker';
import type { PresetsLayerProps } from '../SlotWorkArea.type';

/** The preset picker over the work area: only for a draft that can change. */
const PresetsLayer = ({ open, session, locked, onClose }: PresetsLayerProps) => {
  const { draft, change } = session;
  if (!open || draft === null || locked) return null;

  return <PresetPicker open block={draft.block} onApply={change} onClose={onClose} />;
};

export { PresetsLayer };
