/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { VIEW_MODES } from './entry.constants';
import type { ViewModeSwitchProps } from './entry.type';
import './ViewModeSwitch.css';

const ViewModeSwitch = (props: ViewModeSwitchProps) => {
  const { value, modes = VIEW_MODES, labels, onChange } = props;
  const options = useMemo(
    () => VIEW_MODES.filter((mode) => modes.includes(mode)).map((mode) => ({ value: mode, label: labels[mode] })),
    [modes, labels],
  );

  return (
    <Box className="view-mode-switch">
      <SegmentedControl options={options} value={value} onChange={onChange} />
    </Box>
  );
};

export { ViewModeSwitch };
