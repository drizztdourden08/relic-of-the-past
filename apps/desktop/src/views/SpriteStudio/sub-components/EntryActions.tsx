/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon, Stack } from '@drizztdourden08/tessera/primitives';
import { entryInPack } from '../behavior/entry-in-pack';
import { hasPreviewPlace } from '../behavior/has-preview-place';
import { packShowing } from '../behavior/pack-showing';
import type { EntryActionsProps } from './EntryActions.type';
import { EntryMainAction } from './EntryMainAction';

const EntryActions = ({ model, entry }: EntryActionsProps) => {
  const t = useT();
  const { view, actions } = model;
  const { pack } = view;
  const fixed = !entryInPack(entry, pack) || pack?.origin === 'hookshop';

  return (
    <Stack gap="sm">
      <EntryMainAction model={model} entry={entry} />
      <Button variant="secondary" fullWidth icon={<Icon name="eye" />} disabled={!pack || !hasPreviewPlace(entry)} onClick={() => pack && view.openPreview(packShowing(pack, entry))}>
        {t('views-sprite-studio:action.seeInGame')}
      </Button>
      <Button variant="danger" fullWidth icon={<Icon name="undo-2" />} disabled={fixed} onClick={() => actions.backToGameArt(entry.id)}>
        {t('views-sprite-studio:action.backToGameArt')}
      </Button>
    </Stack>
  );
};

export { EntryActions };
