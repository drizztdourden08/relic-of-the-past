/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Button, Flex, SegmentedControl, Select } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { NewChange } from '@rotp/game-core';
import { partsChange } from '../behavior/parts-change';
import { rowsPlan } from '../behavior/rows-plan';
import { BIG_KEY, BIG_KEYS_KEY, COMPLETE_UP_TO_KEY, MAPS_KEY, MAP_AND_COMPASS, RESET_ALL_KEY } from '../DungeonsTab.constants';
import type { DungeonToolbarProps, WorldFilter } from '../DungeonsTab.type';

/** The actions over every dungeon and the world filter. Each action is one change in the log. */
const DungeonToolbar = ({ rows, filter, onFilter, block, readOnly, change }: DungeonToolbarProps) => {
  const t = useT();
  const upTo = useMemo(() => rows.map(({ dungeon, name }) => ({ value: dungeon.id, label: name })), [rows]);
  const worlds = useMemo((): { value: WorldFilter; label: string }[] => [
    { value: 'all', label: t('save-studio-dungeons:filter.all') },
    { value: 'light', label: t('game-labels:group.lightWorld') },
    { value: 'dark', label: t('game-labels:group.darkWorld') },
  ], [t]);
  const apply = (next: NewChange | null): void => {
    if (next !== null) change(next);
  };

  const completeUpTo = (id: string): void => {
    const last = rows.findIndex(({ dungeon }) => dungeon.id === id);
    const target = rows[last];
    if (target === undefined) return;
    apply(rowsPlan({
      rows: rows.slice(0, last + 1), mode: 'complete', block, labelKey: COMPLETE_UP_TO_KEY, labelArgs: { dungeon: target.name },
    }));
  };

  return (
    <Flex gap="sm" align="center" wrap>
      <Select
        value=""
        options={upTo}
        placeholder={t('save-studio-dungeons:toolbar.complete-up-to')}
        aria-label={t('save-studio-dungeons:toolbar.complete-up-to')}
        disabled={readOnly}
        onChange={completeUpTo}
      />
      <Button variant="secondary" size="sm" disabled={readOnly} onClick={() => apply(partsChange(block, rows, MAP_AND_COMPASS, MAPS_KEY))}>
        {t('save-studio-dungeons:toolbar.maps-compasses')}
      </Button>
      <Button variant="secondary" size="sm" disabled={readOnly} onClick={() => apply(partsChange(block, rows, BIG_KEY, BIG_KEYS_KEY))}>
        {t('save-studio-dungeons:toolbar.big-keys')}
      </Button>
      <Button
        variant="secondary"
        size="sm"
        disabled={readOnly}
        onClick={() => apply(rowsPlan({ rows, mode: 'reset', block, labelKey: RESET_ALL_KEY }))}
      >
        {t('save-studio-dungeons:toolbar.reset-all')}
      </Button>
      <SegmentedControl size="sm" value={filter} options={worlds} onChange={onFilter} />
    </Flex>
  );
};

export { DungeonToolbar };
