/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, SegmentedControl, Text } from '@drizztdourden08/tessera/primitives';
import { FLYING_TILES_MODES, FLYING_TILES_MODE_LINES, FLYING_TILES_MODE_NAMES } from './flying-tiles.constants';
import { KeyedControlRow } from '../KeyedControlRow';
import type { ControlContext } from '../settings-controls.type';
import './FlyingTilesRows.css';

const FlyingTilesModeRow = (props: ControlContext) => {
  const { settings, onChange, disabled } = props;
  const t = useT();
  const text = useText();
  const { flyingTilesMode } = settings;
  const options = useMemo(() => FLYING_TILES_MODES.map((value) => ({ value, label: text(FLYING_TILES_MODE_NAMES[value]) })), [text]);
  const control = (
    <SegmentedControl
      aria-label={t('settings-gameplay:flying-tiles-mode.label')}
      value={flyingTilesMode}
      options={options}
      disabled={disabled}
      onChange={(mode) => onChange({ flyingTilesMode: mode })}
    />
  );
  return (
    <Box className="flying-tiles-rows">
      <KeyedControlRow settingKey="flyingTilesMode" input={{ kind: 'custom', control, text: text(FLYING_TILES_MODE_NAMES[flyingTilesMode]) }} disabled={disabled} />
      <Text as="p" variant="caption" className="flying-tiles-rows__line">{text(FLYING_TILES_MODE_LINES[flyingTilesMode])}</Text>
    </Box>
  );
};

export { FlyingTilesModeRow };
