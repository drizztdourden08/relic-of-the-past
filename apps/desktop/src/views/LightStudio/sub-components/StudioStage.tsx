/* @layer renderer-components @kind component */
import { useMemo, useRef } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Canvas } from '@drizztdourden08/tessera/primitives';
import type { PixelRect } from '@app/light-editing';
import type { StagePoint } from '../behavior/light-studio.type';
import type { StageScreen } from '../behavior/stage-screen.type';
import { useStageDrawing } from '../behavior/useStageDrawing';
import { useStagePointer } from '../behavior/useStagePointer';
import { useStudioKeys } from '../behavior/useStudioKeys';
import { useStudio } from '../behavior/useStudio';
import type { StudioStageProps } from './StudioStage.type';

const StudioStage = ({ onSave }: StudioStageProps) => {
  const model = useStudio();
  const t = useT();
  const boxRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLCanvasElement>(null);
  const marksRef = useRef<HTMLCanvasElement>(null);
  const hoverRef = useRef<StagePoint | null>(null);
  const draftRef = useRef<PixelRect | null>(null);
  const modelRef = useRef(model);
  modelRef.current = model;
  const screen = useMemo<StageScreen>(() => ({ boxRef, lightRef, marksRef, hoverRef, draftRef, modelRef }), []);
  useStageDrawing(screen);
  const pointer = useStagePointer(screen);
  const keys = useStudioKeys(model, onSave);

  return (
    <Box ref={boxRef} className="light-studio__stage" tabIndex={0} role="application" aria-label={t('light-studio:stage.label')} {...pointer} {...keys}>
      <Canvas ref={lightRef} className="light-studio__canvas" />
      <Canvas ref={marksRef} className="light-studio__canvas" />
    </Box>
  );
};

export { StudioStage };
