/* @layer renderer-components @kind logic */
import type { OutlineRowState } from '@app/views/HudLayoutEditor/sub-components/OutlineRow.type';
import type { OutlineActivity } from './outline-row-state.type';

const outlineRowState = (id: string, activity: OutlineActivity): OutlineRowState => ({
  selected: activity.selectedId === id,
  dragging: activity.sourceId === id,
  dropZone: activity.preview?.rowId === id ? activity.preview.zone : null,
  springing: activity.springingId === id,
  shaking: activity.shakingId === id,
});

export { outlineRowState };
