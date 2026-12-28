/* @layer renderer-widgets @kind hook */
import { useMemo } from 'react';
import { padStateOf } from '@drizztdourden08/brock-input';
import { useText } from '@drizztdourden08/brock-react';
import type { DisplayPad, PadReading } from '@app/input-display';
import type { PadView } from '../ControlsWidget.type';
import { extraKeysOf } from './extra-keys-of';
import { overlayStateOf } from './overlay-state-of';
import { partsOfPad } from './parts-of-pad';

const usePadView = (pad: DisplayPad, reading: PadReading | undefined): PadView => {
  const text = useText();
  const parts = useMemo(() => partsOfPad(pad, text), [pad, text]);
  const { slots, extras } = useMemo(() => padStateOf(reading?.buttons ?? [], reading?.axes ?? [], pad), [pad, reading]);
  return { pad, parts, state: overlayStateOf(slots), extras: extraKeysOf(pad, extras, text) };
};

export { usePadView };
