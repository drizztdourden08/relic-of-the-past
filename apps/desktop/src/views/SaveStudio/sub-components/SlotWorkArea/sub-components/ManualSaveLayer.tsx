/* @layer renderer-components @kind component */
import { ManualSaveDialog } from '../../ManualSaveDialog';
import { lastPresetName } from '../../../behavior/last-preset-name';
import { useManualBuild } from '../../../behavior/useManualBuild';
import type { ManualSaveLayerProps } from '../SlotWorkArea.type';

/** The manual save dialog over the File tab: built from the draft, so it needs a file that holds one. */
const ManualSaveLayer = ({ open, target, fileName, session, onClose }: ManualSaveLayerProps) => {
  const { draft } = session;
  const build = useManualBuild(target);
  if (!open || draft === null) return null;

  return (
    <ManualSaveDialog
      open
      block={draft.block}
      presetName={lastPresetName(draft)}
      fileName={fileName}
      onBuild={build}
      onClose={onClose}
    />
  );
};

export { ManualSaveLayer };
