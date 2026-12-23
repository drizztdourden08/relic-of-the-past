/* @layer renderer-components @kind component */
import { OutlinePanel } from './OutlinePanel';
import { RootPicker } from './RootPicker';
import type { OutlineRailProps } from './OutlineRail.type';

const OutlineRail = (props: OutlineRailProps) => {
  const { editor } = props;
  const { edits, root, sample } = editor;

  return (
    <>
      <RootPicker root={root} />
      <OutlinePanel
        doc={root.doc}
        selectedId={edits.selectedId}
        slotNumbers={sample.slots.map((slot) => slot.index)}
        slots={sample.slots}
        onSelect={edits.select}
        onRemove={edits.remove}
        onDuplicate={(id) => edits.duplicate(root.doc, id)}
        onDrop={edits.drop}
      />
    </>
  );
};

export { OutlineRail };
