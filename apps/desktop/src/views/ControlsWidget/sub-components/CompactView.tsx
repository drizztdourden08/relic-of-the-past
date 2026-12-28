/* @layer renderer-widgets @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { usedKeys } from '@app/input-display';
import { shownPad } from '../behavior/shown-pad';
import type { LiveViewProps } from '../ControlsWidget.type';
import { CompactKeys } from './CompactKeys';
import { CompactPad } from './CompactPad';
import './CompactView.css';

const CompactView = ({ display, prefs }: LiveViewProps) => {
  const { device, line, shown } = prefs;
  const pad = shownPad(display, device);
  return (
    <Box as="ul" className="compact-input" data-line={line}>
      {pad
        ? <CompactPad pad={pad} reading={display.readings[pad.key]} shown={shown} />
        : <CompactKeys used={usedKeys(display.mapping)} pressed={display.keys} shown={shown} />}
    </Box>
  );
};

export { CompactView };
