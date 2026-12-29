/* @layer renderer-widgets @kind hook */
import { useMemo } from 'react';
import { padStateOf } from '@drizztdourden08/brock-input';
import { padToOverlayState } from '@drizztdourden08/brock-input/renderer';
import { useText } from '@drizztdourden08/brock-react';
import type { DisplayPad, PadReading } from '@app/input-display';
import type { PadView } from '../ControlsWidget.type';
import { extraKeysOf } from './extra-keys-of';
import { partsOfPad } from './parts-of-pad';

const usePadView = (pad: DisplayPad, reading: PadReading | undefined): PadView => {
  const text = useText();
  const parts = useMemo(() => partsOfPad(pad, text), [pad, text]);
  const live = useMemo(() => padStateOf(reading?.buttons ?? [], reading?.axes ?? [], pad), [pad, reading]);
  return { pad, parts, state: padToOverlayState(live, parts), extras: extraKeysOf(pad, live.extras, text) };
};

export { usePadView };
