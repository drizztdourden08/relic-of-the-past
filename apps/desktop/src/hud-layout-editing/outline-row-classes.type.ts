/* @layer renderer-components @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { DropZone } from './drop-intent';

interface OutlineRowClassInput {
  selected: boolean;
  dragging: boolean;
  dropZone: DropZone | null;
  shaking: boolean;
  locked: Text | undefined;
  isScreen: boolean | undefined;
  hidden: boolean;
  pinned: boolean;
}

export type { OutlineRowClassInput };
