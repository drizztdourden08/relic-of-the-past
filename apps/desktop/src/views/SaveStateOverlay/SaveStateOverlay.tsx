/* @layer renderer-components @kind component */
import { useSaveSlots } from './behavior/useSaveSlots';
import { useShownSaves } from './behavior/useShownSaves';
import { useSlotActions } from './behavior/useSlotActions';
import { SavesPanel } from './sub-components/SavesPanel';
import type { SaveStateOverlayProps } from './SaveStateOverlay.type';

const SaveStateOverlay = (props: SaveStateOverlayProps) => {
  const { open, onClose, highlightedSlot = null, holdProgress = 0, hints } = props;
  const { slots, visible, animating, loadSlots } = useSaveSlots(open);
  const { busy, handleSave, handleLoad } = useSlotActions(loadSlots, onClose);
  const { shown, pictures } = useShownSaves({ slots, visible, animating, busy, highlightedSlot, holdProgress, hints });

  if (shown === null) return null;

  return <SavesPanel shown={shown} pictures={pictures} onClose={onClose} onSave={handleSave} onLoad={handleLoad} />;
};

export { SaveStateOverlay };
