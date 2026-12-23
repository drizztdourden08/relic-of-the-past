/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon } from '@drizztdourden08/tessera/primitives';
import { ExportHudDialog } from './sub-components/ExportHudDialog';
import { ImportedHudsDialog } from './sub-components/ImportedHudsDialog';
import type { HudPacksPanel, HudPacksProps } from './HudPacks.type';

const HudPacks = (props: HudPacksProps) => {
  const { host } = props;
  const t = useT();
  const [panel, setPanel] = useState<HudPacksPanel>('closed');

  return (
    <>
      <Button variant="secondary" size="sm" icon={<Icon name="package" />} onClick={() => setPanel('list')}>
        {t('hud-editor:packs.open')}
      </Button>
      {panel === 'list' && <ImportedHudsDialog host={host} onPanel={setPanel} />}
      {panel === 'export' && <ExportHudDialog host={host} onPanel={setPanel} />}
    </>
  );
};

export { HudPacks };
