/* @layer renderer-widgets @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { PadDrawing } from '@app/compounds/PadDrawing';
import { useRoomSize } from '@app/hooks/useRoomSize';
import { usePadView } from '../behavior/usePadView';
import { NAMES_MIN_WIDTH } from '../ControlsWidget.constants';
import type { PadFigureProps } from '../ControlsWidget.type';
import { NamedPad } from './NamedPad';

const PadFigure = ({ pad, reading, names }: PadFigureProps) => {
  const { parts, state, extras } = usePadView(pad, reading);
  const { roomRef, width, height } = useRoomSize();

  return (
    <Box ref={roomRef} className="controls-stage__pad">
      {names && width >= NAMES_MIN_WIDTH && height > 0
        ? <NamedPad pad={pad} parts={parts} state={state} width={width} height={height} />
        : <PadDrawing look={pad.look} parts={parts} state={state} extras={extras} label={pad.name} />}
    </Box>
  );
};

export { PadFigure };
