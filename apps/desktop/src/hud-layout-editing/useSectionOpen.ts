/* @layer renderer-components @kind hook */
import { useHudEditorViewStore } from '@app/stores/hud-editor-view-store';
import type { InspectorSectionKey } from '@app/views/HudLayoutEditor/sub-components/NodeInspector.type';

const useSectionOpen = () => {
  const openSections = useHudEditorViewStore((s) => s.openSections);
  const toggle = useHudEditorViewStore((s) => s.toggleSection);
  return { isOpen: (key: InspectorSectionKey): boolean => openSections.has(key), toggle };
};

export { useSectionOpen };
