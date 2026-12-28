/* @layer renderer-widgets @kind component */
import { PadOverlay } from '@drizztdourden08/brock-input/renderer';
import { Box } from '@drizztdourden08/tessera/primitives';
import { FitBox } from '@app/compounds/FitBox';
import { PadDrawing } from '@app/compounds/PadDrawing';
import { PAD_SHAPES } from '@app/input/pad-art';
import { usePadView } from '../behavior/usePadView';
import { useIsWide } from '../behavior/useIsWide';
import { NAMES_LARGEST, NAMES_MIN_WIDTH } from '../ControlsWidget.constants';
import type { PadFigureProps } from '../ControlsWidget.type';

const PadFigure = ({ pad, reading, names }: PadFigureProps) => {
  const { parts, state, extras } = usePadView(pad, reading);
  const { boxRef, isWide } = useIsWide(NAMES_MIN_WIDTH);
  const { outline, anchors } = PAD_SHAPES[pad.look];

  return (
    <Box ref={boxRef} className="controls-stage__pad">
      {names && isWide
        ? (
          <FitBox limit={NAMES_LARGEST}>
            <Box className="controls-stage__named">
              <PadOverlay outline={outline} anchors={anchors} slots={parts} state={state} label={pad.name} />
            </Box>
          </FitBox>
        )
        : <PadDrawing look={pad.look} parts={parts} state={state} extras={extras} label={pad.name} />}
    </Box>
  );
};

export { PadFigure };
