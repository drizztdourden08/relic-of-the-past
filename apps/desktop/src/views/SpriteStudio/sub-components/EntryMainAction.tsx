/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout, Icon } from '@drizztdourden08/tessera/primitives';
import { entryInPack } from '../behavior/entry-in-pack';
import type { EntryActionsProps } from './EntryActions.type';

const EntryMainAction = ({ model, entry }: EntryActionsProps) => {
  const t = useT();
  const { view, gameArt, actions } = model;
  const { pack } = view;

  if (pack?.origin === 'hookshop') {
    return (
      <>
        <Callout tone="info" variant="footnote">{t('compounds:installed-origin.read-only-note')}</Callout>
        <Button variant="primary" fullWidth icon={<Icon name="copy" />} disabled={!pack.mayRepackage} onClick={() => void actions.copy()}>
          {t('compounds:installed-origin.duplicate-to-edit')}
        </Button>
      </>
    );
  }
  if (entry.target) {
    return (
      <Button variant="primary" fullWidth icon={<Icon name="pencil" />} disabled={!pack || !gameArt[entry.id]} onClick={view.openEditor}>
        {t('views-sprite-studio:detail.edit')}
      </Button>
    );
  }
  if (entryInPack(entry, pack)) return null;
  return (
    <Button variant="primary" fullWidth disabled={!pack} onClick={() => actions.addBuilding(entry.id)}>
      {t('views-sprite-studio:detail.useDoorway')}
    </Button>
  );
};

export { EntryMainAction };
