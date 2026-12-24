/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { useShipFixes } from '../../behavior/useShipFixes';
import type { HudPacksCheckedProps } from '../../HudPacks.type';
import { ShipCheckList } from '../ShipCheckList';

const ShipListDialog = (props: HudPacksCheckedProps) => {
  const { host, rows, onPanel } = props;
  const t = useT();
  const close = useCallback(() => onPanel('closed'), [onPanel]);
  const fixes = useShipFixes(host, close);

  return (
    <Dialog
      open
      size="lg"
      title={t('hud-editor:ship.title')}
      message={t('hud-editor:ship.message')}
      confirmLabel={t('hud-editor:packs.close')}
      hideCancel
      onConfirm={close}
      onCancel={close}
    >
      <ShipCheckList rows={rows} fixes={fixes} />
    </Dialog>
  );
};

export { ShipListDialog };
