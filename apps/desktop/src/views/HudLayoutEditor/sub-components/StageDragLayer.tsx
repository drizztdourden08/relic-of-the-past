/* @layer renderer-components @kind component */
import { useNudgeKeys, useStageDrag } from '@app/hud-layout-editing/stage-drag';
import { pickIdOf, useNodeMarks } from '@app/hud-layout-editing/node-marks';
import { DragGhost } from './DragGhost';
import { StageDropMark } from './StageDropMark';
import { StageSelection } from './StageSelection';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { StageDragLayerProps } from './StageDragLayer.type';

const StageDragLayer = (props: StageDragLayerProps) => {
  const { doc, placed, scale, edits } = props;
  const drag = useStageDrag(props);
  const { hidden, pinned } = useNodeMarks(doc);
  const { selectedId } = edits;
  useNudgeKeys({ doc, edits, isPinned: pinned.isOn });
  const pickable = placed.filter(({ id }) => !hidden.isOn(id) && (id === selectedId || !pinned.isOn(id)));
  const startDrag = (event: ReactPointerEvent, placedId: string): void => {
    const id = pickIdOf(doc, placedId);
    if (!pinned.isOn(id)) drag.start(event, id);
  };

  return (
    <>
      <StageDropMark drop={drag.drop} scale={scale} />
      <StageSelection
        nodes={pickable}
        scale={scale}
        selectedId={selectedId}
        draggingId={drag.sourceId}
        onSelect={(id) => edits.select(pickIdOf(doc, id))}
        onDragStart={startDrag}
      />
      <DragGhost model={drag.ghost} />
    </>
  );
};

export { StageDragLayer };
