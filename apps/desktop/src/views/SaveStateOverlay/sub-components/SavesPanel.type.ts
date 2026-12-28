/* @layer renderer-components @kind types */
import type { SavesPicture } from '@rotp/stream-views';

interface SavesPanelProps {
  shown: SavesPicture;
  pictures: readonly (string | null)[];
  onClose: () => void;
  onSave: (slot: number) => void;
  onLoad: (slot: number) => void;
}

export type { SavesPanelProps };
