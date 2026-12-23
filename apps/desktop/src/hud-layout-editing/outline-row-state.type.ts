/* @layer renderer-components @kind types */
import type { DropPreview } from '@app/views/HudLayoutEditor/sub-components/OutlinePanel.type';

interface OutlineActivity {
  selectedId: string | null;
  sourceId: string | null;
  preview: DropPreview | null;
  springingId: string | null;
  shakingId: string | null;
}

export type { OutlineActivity };
