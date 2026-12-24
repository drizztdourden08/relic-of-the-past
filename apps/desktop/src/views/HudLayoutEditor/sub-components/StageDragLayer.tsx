/* @layer renderer-components @kind component */
import { useNudgeKeys, useStageDrag } from '@app/hud-layout-editing/stage-drag';
import { useNodeMarks } from '@app/hud-layout-editing/node-marks';
import { DragGhost } from './DragGhost';
import { StageDropMark } from './StageDropMark';
import { StageSelection } from './StageSelection';
import type { StageDragLayerProps } from './StageDragLayer.type';

const StageDragLayer = (props: StageDragLayerProps) => {
  const { doc, placed, scale, edits } = props;
  const drag = useStageDrag(props);
  const { hidden, pinned } = useNodeMarks(doc);
  const { selectedId } = edits;
  useNudgeKeys({ doc, edits, isPinned: pinned.isOn });
  const pickable = placed.filter(({ id }) => !hidden.isOn(id) && (id === selectedId || !pinned.isOn(id)));

  return (
    <>
      <StageDropMark drop={drag.drop} scale={scale} />
      <StageSelection
        nodes={pickable}
        scale={scale}
        selectedId={selectedId}
        draggingId={drag.sourceId}
        onSelect={edits.select}
        onDragStart={(event, id) => { if (!pinned.isOn(id)) drag.start(event, id); }}
      />
      <DragGhost model={drag.ghost} />
    </>
  );
};

export { StageDragLayer };
