/* @layer renderer-app @kind component */
import { SavesPanel } from '@app/views/SaveStateOverlay/sub-components/SavesPanel';
import { useStreamStore } from '../../../store/useStreamStore';
import { DO_NOTHING, NO_PICTURES } from '../../../stream.constants';

const StreamSaves = () => {
  const shown = useStreamStore((s) => s.slices.overlays?.saves ?? null);
  const pictures = useStreamStore((s) => s.slices.look?.savePictures) ?? NO_PICTURES;
  if (shown === null) return null;

  return <SavesPanel shown={shown} pictures={pictures} onClose={DO_NOTHING} onSave={DO_NOTHING} onLoad={DO_NOTHING} />;
};

export { StreamSaves };
