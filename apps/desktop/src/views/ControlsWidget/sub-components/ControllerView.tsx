/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { KeyboardDrawing } from '@app/compounds/KeyboardDrawing';
import { usedKeys } from '@app/input-display';
import { shownPad } from '../behavior/shown-pad';
import type { LiveViewProps } from '../ControlsWidget.type';
import { PadFigure } from './PadFigure';
import './ControllerView.css';

const ControllerView = ({ display, prefs }: LiveViewProps) => {
  const t = useT();
  const pad = shownPad(display, prefs.device);

  return (
    <Box className="controls-stage">
      {pad
        ? <PadFigure pad={pad} reading={display.readings[pad.key]} names={prefs.names} />
        : (
          <KeyboardDrawing
            used={usedKeys(display.mapping)}
            pressed={display.keys}
            label={t('widgets:controls.keyboard')}
            block={prefs.keyboard === 'full' ? 'full' : undefined}
          />
        )}
    </Box>
  );
};

export { ControllerView };
