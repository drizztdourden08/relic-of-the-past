/* @layer renderer-widgets @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ControlMenuRow } from '@drizztdourden08/tessera/composites';
import { Select } from '@drizztdourden08/tessera/primitives';
import { KEYBOARD_KEY, useInputDisplay } from '@app/input-display';
import { ACTIVE_DEVICE } from '../ControlsWidget.constants';
import type { ViewRowsProps } from '../ControlsWidget.type';

const DeviceRow = ({ prefs, setPref }: ViewRowsProps) => {
  const t = useT();
  const { pads } = useInputDisplay();
  const label = t('widgets:controls.device.label');
  const options = useMemo(() => [
    { value: ACTIVE_DEVICE, label: t('widgets:controls.device.active') },
    { value: KEYBOARD_KEY, label: t('widgets:controls.keyboard') },
    ...pads.map(({ key, name }) => ({ value: key, label: name })),
  ], [pads, t]);
  const isKnown = options.some(({ value }) => value === prefs.device);

  return (
    <ControlMenuRow label={label} hint={{ label, description: t('widgets:controls.device.description') }}>
      <Select
        aria-label={label}
        options={options}
        value={isKnown ? prefs.device : ACTIVE_DEVICE}
        onChange={(device) => setPref('device', device)}
      />
    </ControlMenuRow>
  );
};

export { DeviceRow };
