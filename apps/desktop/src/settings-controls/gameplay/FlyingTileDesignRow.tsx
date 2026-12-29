/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { FlyingTilesPicker } from '@app/compounds/FlyingTilesPicker';
import { flyingTileCards } from './flying-tile-cards';
import { FLYING_TILE_NAMES } from './flying-tiles.constants';
import { KeyedControlRow } from '../KeyedControlRow';
import type { ControlContext } from '../settings-controls.type';
import './FlyingTilesRows.css';

const FlyingTileDesignRow = (props: ControlContext) => {
  const { settings, onChange, disabled } = props;
  const t = useT();
  const text = useText();
  const cards = useMemo(() => flyingTileCards(text), [text]);
  const chosen = useMemo(() => [settings.flyingTileDesign], [settings.flyingTileDesign]);
  const name = text(FLYING_TILE_NAMES[settings.flyingTileDesign]);
  return (
    <Box className="flying-tiles-rows">
      <KeyedControlRow settingKey="flyingTileDesign" input={{ kind: 'custom', control: <Text as="span">{name}</Text>, text: name }} disabled={disabled} />
      <FlyingTilesPicker
        label={t('settings-gameplay:flying-tile-design.label')}
        cards={cards}
        chosen={chosen}
        disabled={disabled}
        onPick={(flyingTileDesign) => onChange({ flyingTileDesign })}
      />
    </Box>
  );
};

export { FlyingTileDesignRow };
