/* @layer renderer-components @kind component */
import { OutlinePanel } from './OutlinePanel';
import { RootPicker } from './RootPicker';
import type { OutlineRailProps } from './OutlineRail.type';

const OutlineRail = (props: OutlineRailProps) => {
  const { editor } = props;
  const { edits, root, slots } = editor;

  return (
    <>
      <RootPicker root={root} />
      <OutlinePanel
        doc={root.doc}
        selectedId={edits.selectedId}
        slotNumbers={slots.map((slot) => slot.index)}
        onSelect={edits.select}
        onRemove={edits.remove}
        onDrop={edits.drop}
      />
    </>
  );
};

export { OutlineRail };
