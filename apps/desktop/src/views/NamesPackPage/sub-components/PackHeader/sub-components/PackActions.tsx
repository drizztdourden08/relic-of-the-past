/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Flex, Icon, Status } from '@drizztdourden08/tessera/primitives';
import { usePackExport } from '../../../behavior/usePackExport';
import { packStatusOf } from '../behavior/pack-status-of';
import type { PackActionsProps } from '../PackHeader.type';

const PackActions = ({ draft, packId, readOnly, reason }: PackActionsProps) => {
  const t = useT();
  const { dirty, waiting, saving, undo, save } = draft;
  const { exporting, exportStatus, exportPack } = usePackExport(packId, save);
  const status = packStatusOf(t, { draft, reason, exportStatus, readOnly });
  const stuck = reason !== null;

  return (
    <Flex gap="sm" align="center" justify="end" wrap>
      {status === null ? null : <Status tone={status.tone}>{status.text}</Status>}
      {readOnly ? null : (
        <>
          <Button variant="ghost" icon={<Icon name="rotate-ccw" />} disabled={!(dirty || waiting) || saving} onClick={undo}>
            {t('language-names:page.undo')}
          </Button>
          <Button variant="primary" icon={<Icon name="save" />} loading={saving} disabled={!dirty || stuck}
            onClick={() => { void save(); }}>
            {t('language-names:page.save')}
          </Button>
        </>
      )}
      <Button variant="secondary" icon={<Icon name="download" />} loading={exporting} disabled={stuck}
        onClick={() => { void exportPack(); }}>
        {t('data-manager:name-layers.export')}
      </Button>
    </Flex>
  );
};

export { PackActions };
