/* @layer renderer-widgets @kind component */
import { useSplitEditorStore } from '@app/stores/split-editor-store';
import { SplitEditorDialog } from '@app/views/SplitEditor';

const WidgetSplitEditor = () => {
  const open = useSplitEditorStore((s) => s.open);
  const hide = useSplitEditorStore((s) => s.hide);
  return <SplitEditorDialog open={open} onClose={hide} />;
};

export { WidgetSplitEditor };
