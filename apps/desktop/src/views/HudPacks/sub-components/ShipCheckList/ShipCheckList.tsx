/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { CheckList } from '@drizztdourden08/tessera/composites';
import type { Check } from '@drizztdourden08/tessera/composites';
import { rowsLeft } from '../../ship-list';
import type { ShipCheckListProps } from './ShipCheckList.type';
import { ShipFixButton } from './ShipFixButton';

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
    <CheckList
      label={t('hud-editor:ship.title')}
      summary={left === 0 ? t('hud-editor:ship.ready') : t('hud-editor:ship.left', { count: left })}
      checks={checks}
    />
  );
};

export { ShipCheckList };
