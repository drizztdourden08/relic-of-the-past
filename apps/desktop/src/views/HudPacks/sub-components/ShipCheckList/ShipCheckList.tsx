/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { CheckList } from '@drizztdourden08/tessera/composites';
import type { Check } from '@drizztdourden08/tessera/composites';
import { Stack, Text } from '@drizztdourden08/tessera/primitives';
import { rowsLeft } from '../../behavior/rows-left';
import type { ShipCheckListProps } from './ShipCheckList.type';
import { ShipFixButton } from './sub-components/ShipFixButton';

const ShipCheckList = (props: ShipCheckListProps) => {
  const { rows, fixes } = props;
  const t = useT();
  const left = rowsLeft(rows);

  const checks = useMemo((): Check[] => rows.map((row) => ({
    id: row.id,
    label: row.label,
    state: row.state,
    detail: row.detail,
    action: row.add || row.place ? <ShipFixButton row={row} fixes={fixes} /> : undefined,
  })), [fixes, rows]);

  return (
    <Stack gap="sm">
      {fixes.needsCopy && <Text variant="caption" tone="muted">{t('hud-editor:packs.export-needs-own')}</Text>}
      <CheckList
        label={t('hud-editor:ship.title')}
        summary={left === 0 ? t('hud-editor:ship.ready') : t('hud-editor:ship.left', { count: left })}
        checks={checks}
      />
    </Stack>
  );
};

export { ShipCheckList };
