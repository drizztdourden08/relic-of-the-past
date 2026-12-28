/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon } from '@drizztdourden08/tessera/primitives';
import { ExportHudDialog } from './sub-components/ExportHudDialog';
import { ImportedHudsDialog } from './sub-components/ImportedHudsDialog';
import { ShipListDialog } from './sub-components/ShipListDialog';
import { rowsLeft } from './behavior/rows-left';
import { useShipRows } from './behavior/useShipRows';
import type { HudPacksPanel, HudPacksProps } from './HudPacks.type';

const HudPacks = (props: HudPacksProps) => {
  const { host } = props;
  const t = useT();
  const [panel, setPanel] = useState<HudPacksPanel>('closed');
  const rows = useShipRows(host.layout);
  const left = rowsLeft(rows);

  return (
    <>
      <Button variant="secondary" size="sm" icon={<Icon name="package" />} onClick={() => setPanel('list')}>
        {t('hud-editor:packs.open')}
      </Button>
      <Button variant="secondary" size="sm" icon={<Icon name="list-checks" />} onClick={() => setPanel('checks')}>
        {left === 0 ? t('hud-editor:ship.open-ready') : t('hud-editor:ship.open-left', { count: left })}
      </Button>
      {panel === 'list' && <ImportedHudsDialog host={host} onPanel={setPanel} />}
      {panel === 'export' && <ExportHudDialog host={host} rows={rows} onPanel={setPanel} />}
      {panel === 'checks' && <ShipListDialog host={host} rows={rows} onPanel={setPanel} />}
    </>
  );
};

export { HudPacks };
