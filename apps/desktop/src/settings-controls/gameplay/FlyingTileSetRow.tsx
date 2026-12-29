/* @layer renderer-app @kind component */
import { useCallback, useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, Button, ButtonRow, Text } from '@drizztdourden08/tessera/primitives';
import { FLYING_TILE_DESIGNS } from '@rotp/features';
import type { FlyingTileDesignId } from '@rotp/features';
import { FlyingTilesPicker } from '@app/compounds/FlyingTilesPicker';
import { flyingTileCards } from './flying-tile-cards';
import { KeyedControlRow } from '../KeyedControlRow';
import type { ControlContext } from '../settings-controls.type';
import './FlyingTilesRows.css';

const ALL_DESIGNS = FLYING_TILE_DESIGNS.map(({ id }) => id);

const FlyingTileSetRow = (props: ControlContext) => {
  const { settings: { flyingTileSet }, onChange, disabled } = props;
  const t = useT();
  const text = useText();
  const cards = useMemo(() => flyingTileCards(text), [text]);
  const handlePick = useCallback((id: FlyingTileDesignId) => {
    onChange({ flyingTileSet: ALL_DESIGNS.filter((design) => (design === id) !== flyingTileSet.includes(design)) });
  }, [flyingTileSet, onChange]);
  const count = t('settings-gameplay:flying-tile-set.count', { count: flyingTileSet.length, total: ALL_DESIGNS.length });
  const control = (
    <ButtonRow>
      <Text as="span" variant="caption" tone="dim">{count}</Text>
      <Button variant="secondary" size="sm" disabled={disabled} onClick={() => onChange({ flyingTileSet: ALL_DESIGNS })}>{t('settings-gameplay:flying-tile-set.all')}</Button>
      <Button variant="secondary" size="sm" disabled={disabled} onClick={() => onChange({ flyingTileSet: [] })}>{t('settings-gameplay:flying-tile-set.none')}</Button>
    </ButtonRow>
  );
  return (
    <Box className="flying-tiles-rows">
      <KeyedControlRow settingKey="flyingTileSet" input={{ kind: 'custom', control, text: count }} disabled={disabled} />
      <FlyingTilesPicker label={t('settings-gameplay:flying-tile-set.label')} several cards={cards} chosen={flyingTileSet} disabled={disabled} onPick={handlePick} />
    </Box>
  );
};

export { FlyingTileSetRow };
