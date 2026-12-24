/* @layer renderer-components @kind component */
import { PresetPicker } from '../../PresetPicker';
import type { PresetsLayerProps } from '../SlotWorkArea.type';

const PresetsLayer = ({ open, session, onClose }: PresetsLayerProps) => {
  const { draft, readOnly, change } = session;
  if (!open || draft === null || readOnly) return null;

  return <PresetPicker open block={draft.block} onApply={change} onClose={onClose} />;
};

export { PresetsLayer };
