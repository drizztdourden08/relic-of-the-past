/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout, Icon, Stack } from '@drizztdourden08/tessera/primitives';
import { HookshopEmpty } from '@app/views/Store/sub-components/HookshopEmpty';
import type { NamesPackListProps } from './NamesPackList.type';
import { NamesPackRow } from './NamesPackRow';
import { ReplacePackQuestion } from './pack-work';
import { usePackUsers } from './usePackUsers';

const NamesPackList = (props: NamesPackListProps) => {
  const t = useT();
  const { packs, selected, canPackage, isInstalled, onSelect, onDelete, onNew, newError, onPackage, onFromPatch, importing } = props;
  const usersOf = usePackUsers();

  return (
    <Stack gap="xs">
      <Button variant="secondary" fullWidth icon={<Icon name="plus" />} onClick={onNew}>{t('language-names:page.new-pack')}</Button>
      {newError && <Callout tone="danger">{newError}</Callout>}
      <Button variant="secondary" fullWidth icon={<Icon name="package" />} disabled={!canPackage} onClick={onPackage}>
        {t('data-manager:names-packs.package')}
      </Button>
      <Button variant="secondary" fullWidth icon={<Icon name="copy" />} disabled={!canPackage} onClick={onFromPatch}>
        {t('data-manager:names-packs.from-patch')}
      </Button>
      <Button variant="secondary" fullWidth icon={<Icon name="download" />} loading={importing.busy}
        onClick={() => { void importing.start(); }}>
        {t('data-manager:names-packs.import')}
      </Button>
      {importing.error && <Callout tone="danger">{importing.error}</Callout>}
      {packs.length === 0 && <HookshopEmpty message={t('data-manager:names-packs.none')} kind="names" />}
      {packs.map((pack) => (
        <NamesPackRow key={pack.id} pack={pack} selected={selected === pack.id} used={usersOf(pack.id).length > 0}
          installed={isInstalled(pack.id)} onSelect={onSelect} onDelete={onDelete} />
      ))}
      <ReplacePackQuestion question={importing.question} />
    </Stack>
  );
};

export { NamesPackList };
