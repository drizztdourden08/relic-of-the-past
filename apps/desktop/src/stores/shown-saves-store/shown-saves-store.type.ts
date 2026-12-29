/* @layer renderer-stores @kind types */
import type { SavesPicture } from '@rotp/stream-views';

interface ShownSavesStore {
  shown: SavesPicture | null;
  pictures: readonly (string | null)[];
}

export type { ShownSavesStore };
