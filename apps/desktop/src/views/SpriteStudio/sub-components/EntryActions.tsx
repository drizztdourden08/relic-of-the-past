/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout, Icon, Stack } from '@drizztdourden08/tessera/primitives';
import { entryInPack } from '../behavior/entry-in-pack';
import { packShowing } from '../behavior/pack-showing';
import type { EntryActionsProps } from './EntryActions.type';

const EntryActions = ({ model, entry }: EntryActionsProps) => {
  const t = useT();
  const { view, gameArt, actions } = model;
  const { pack } = view;
  const { target } = entry;
  const replaced = entryInPack(entry, pack);
  const locked = pack?.origin === 'hookshop';

  return (
    <Stack gap="sm">
      {locked && <Callout tone="info" variant="footnote">{t('compounds:installed-origin.read-only-note')}</Callout>}
      {locked && (
        <Button variant="primary" fullWidth icon={<Icon name="copy" />} disabled={!pack.mayRepackage} onClick={() => void actions.copy()}>
          {t('compounds:installed-origin.duplicate-to-edit')}
        </Button>
      )}
      {!locked && target && (
        <Button variant="primary" fullWidth icon={<Icon name="pencil" />} disabled={!pack || !gameArt[entry.id]} onClick={view.openEditor}>
          {t('views-sprite-studio:detail.edit')}
        </Button>
      )}
      {!locked && !target && !replaced && (
        <Button variant="primary" fullWidth disabled={!pack} onClick={() => actions.addBuilding(entry.id)}>
          {t('views-sprite-studio:detail.useDoorway')}
        </Button>
      )}
      <Button variant="secondary" fullWidth icon={<Icon name="eye" />} disabled={!pack} onClick={() => pack && view.openPreview(packShowing(pack, entry))}>
        {t('views-sprite-studio:action.seeInGame')}
      </Button>
      <Button variant="danger" fullWidth icon={<Icon name="undo-2" />} disabled={!replaced || locked} onClick={() => actions.backToGameArt(entry.id)}>
        {t('views-sprite-studio:action.backToGameArt')}
      </Button>
    </Stack>
  );
};

export { EntryActions };
