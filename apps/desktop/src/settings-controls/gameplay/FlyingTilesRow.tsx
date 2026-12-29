/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { FlyingTilesPicker } from '@app/compounds/FlyingTilesPicker';
import { KeyedControlRow } from '../KeyedControlRow';
import { FLYING_TILES_NAMES } from './flying-tiles.constants';
import { flyingTilesOptions } from './flying-tiles-options';
import type { ControlContext } from '../settings-controls.type';
import './FlyingTilesRow.css';

const FlyingTilesRow = (props: ControlContext) => {
  const { settings, onChange, disabled } = props;
  const t = useT();
  const text = useText();
  const options = useMemo(() => flyingTilesOptions(text), [text]);
  const name = text(FLYING_TILES_NAMES[settings.flyingTiles]);
  return (
    <Box className="flying-tiles-row">
      <KeyedControlRow settingKey="flyingTiles" input={{ kind: 'custom', control: <Text as="span">{name}</Text>, text: name }} disabled={disabled} />
      <FlyingTilesPicker
        label={t('settings-gameplay:flying-tiles.label')}
        value={settings.flyingTiles}
        options={options}
        disabled={disabled}
        onChange={(flyingTiles) => onChange({ flyingTiles })}
      />
    </Box>
  );
};

export { FlyingTilesRow };
