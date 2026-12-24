/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { HudNodeRenderer } from '@app/compounds/HudNodeRenderer';
import { ContainerOverlay } from './ContainerOverlay';
import { StageFlexEcho } from './StageFlexEcho';
import { StageGridEcho } from './StageGridEcho';
import { StageDragLayer } from './StageDragLayer';
import { measureOf } from '@app/hud-layout-editing/measure-of';
import { useMotionPreview } from '@app/hud-layout-editing/motion-preview';
import { StageBackdrop } from './StageBackdrop';
import { StageDistances } from './StageDistances';
import { StageGridHandles } from './StageGridHandles';
import { StageShownMarks } from './StageShownMarks';
import type { HudContainer, PlacedNode } from '@rotp/hud';
import type { EditorStageProps } from './EditorStage.type';
import { useT } from '@drizztdourden08/brock-react';

const isContainer = (node: PlacedNode['node'] | undefined): node is HudContainer =>
  node?.kind === 'container';

const overlayTargetFor = (placed: readonly PlacedNode[], selectedId: string | null): HudContainer | null => {
  const selected = placed.find((p) => p.id === selectedId)?.node;
  if (isContainer(selected)) return selected;
  const parent = placed.find((p) => p.node.kind === 'container' && p.node.children.some((c) => c.id === selectedId))?.node;
  return isContainer(parent) ? parent : null;
};

const EditorStage = (props: EditorStageProps) => {
  const t = useT();
  const { doc, placed, drawn, shown, sample, words, menu, ground, edits, frame, showGrid } = props;
  const overlayTarget = overlayTargetFor(placed, edits.selectedId);
  const ctx = useMemo(() => measureOf(sample, words), [sample, words]);
  const { stageRef, scale, origin } = frame;
  const preview = useMotionPreview();

  return (
    <Box
      ref={stageRef}
      className="hud-editor-stage"
      style={{ left: origin.x, top: origin.y, width: sample.view.w * scale, height: sample.view.h * scale }}
      onPointerDown={(event) => { if (event.button === 0) edits.select(null); }}
    >
      <StageBackdrop ground={ground} spritesBase={sample.spritesBase} scale={scale} showGrid={showGrid} />
      <HudNodeRenderer
        nodes={drawn}
        scale={scale}
        content={sample.content}
        spritesBase={sample.spritesBase}
        dataScope={sample.dataScope}
        words={words}
        menu={menu}
        clockOverrideMs={preview?.nowMs ?? null}
      />
      {overlayTarget && (
        <ContainerOverlay
          container={overlayTarget}
          placed={placed}
          scale={scale}
          ctx={ctx}
        />
      )}
      <StageGridEcho placed={placed} scale={scale} sample={sample} />
      <StageFlexEcho placed={placed} scale={scale} />
      <StageShownMarks entries={shown} scale={scale} />
      <StageDistances placed={placed} selectedId={edits.selectedId} view={sample.view} scale={scale} />
      <StageDragLayer doc={doc} placed={placed} ctx={ctx} scale={scale} stageRef={stageRef} edits={edits} />
      <StageGridHandles placed={placed} ctx={ctx} scale={scale} stageRef={stageRef} edits={edits} />
      <Text className="hud-editor-stage__stamp">{t('hud-editor:editor-stage.text.sample-content')}</Text>
    </Box>
  );
};

export { EditorStage };
