/* @layer renderer-widgets @kind component */
import { useMemo } from 'react';
import { PadOverlay } from '@drizztdourden08/brock-input/renderer';
import { Box } from '@drizztdourden08/tessera/primitives';
import { FitBox } from '@app/compounds/FitBox';
import { PadDrawing } from '@app/compounds/PadDrawing';
import { useRoomSize } from '@app/hooks/useRoomSize';
import { PAD_SHAPES } from '@app/input/pad-art';
import { ValueBox } from '@app/primitives/ValueBox';
import { namedSize } from '../behavior/named-size';
import { usePadView } from '../behavior/usePadView';
import { NAMES_LARGEST, NAMES_MIN_WIDTH } from '../ControlsWidget.constants';
import type { PadFigureProps } from '../ControlsWidget.type';

const PadFigure = ({ pad, reading, names }: PadFigureProps) => {
  const { parts, state, extras } = usePadView(pad, reading);
  const { roomRef, width, height } = useRoomSize();
  const values = useMemo(() => namedSize({ width, height }), [width, height]);
  const { outline, anchors } = PAD_SHAPES[pad.look];

  return (
    <Box ref={roomRef} className="controls-stage__pad">
      {names && width >= NAMES_MIN_WIDTH
        ? (
          <FitBox limit={NAMES_LARGEST}>
            <ValueBox className="controls-stage__named" values={values}>
              <PadOverlay outline={outline} anchors={anchors} slots={parts} state={state} label={pad.name} />
            </ValueBox>
          </FitBox>
        )
        : <PadDrawing look={pad.look} parts={parts} state={state} extras={extras} label={pad.name} />}
    </Box>
  );
};

export { PadFigure };
