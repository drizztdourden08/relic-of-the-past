/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useHudEditorViewStore } from '@app/stores/hud-editor-view-store';
import { markOf } from './mark-of';
import type { HudLayout } from '@rotp/hud';
import type { NodeMarks } from './node-marks.type';

const useNodeMarks = (doc: HudLayout): NodeMarks => {
  const hiddenNodeIds = useHudEditorViewStore((s) => s.hiddenNodeIds);
  const lockedNodeIds = useHudEditorViewStore((s) => s.lockedNodeIds);
  const toggleHidden = useHudEditorViewStore((s) => s.toggleNodeHidden);
  const toggleLocked = useHudEditorViewStore((s) => s.toggleNodeLocked);

  return useMemo(() => ({
    hidden: markOf(doc, hiddenNodeIds, toggleHidden),
    pinned: markOf(doc, lockedNodeIds, toggleLocked),
  }), [doc, hiddenNodeIds, lockedNodeIds, toggleHidden, toggleLocked]);
};

export { useNodeMarks };
