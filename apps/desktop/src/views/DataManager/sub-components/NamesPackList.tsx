/* @layer renderer-components @kind component */
import type { ReactNode } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button, EmptyState, Icon, IconButton, Stack, Status, Tag } from '@drizztdourden08/tessera/primitives';
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import type { NamePackSummary } from '@rotp/languages';
import { HookshopChip } from '@app/compounds/HookshopChip';
import type { NamesPackListProps } from './NamesPackList.type';

const NamesPackList = (props: NamesPackListProps) => {
  const t = useT();
  const { packs, selected, canPackage, isInstalled, onSelect, onDelete, onNew, onPackage, onFromPatch, onImport, importError } = props;

  const chipOf = (pack: NamePackSummary): ReactNode => {
    if (pack.builtin) return <Tag>{t('data-manager:names-packs.builtin')}</Tag>;
    return isInstalled(pack.id) ? <HookshopChip /> : null;
  };

  const rowOf = (pack: NamePackSummary) => {
    const chip = chipOf(pack);
    return (
      <ListItemRow
        key={pack.id}
        icon={<Icon name="tag" />}
        name={pack.title}
        meta={t('data-manager:names-packs.meta', { count: pack.count, languages: pack.languages.map((one) => one.label).join(', ') })}
        columns={chip ? [{ primary: chip, align: 'end' }] : undefined}
        selected={selected === pack.id}
        onClick={() => onSelect(pack.id)}
        action={pack.builtin ? undefined : (
          <IconButton
            variant="ghost"
            size="sm"
            label={isInstalled(pack.id)
              ? t('data-manager:language-set-list.uninstall', { name: pack.title })
              : t('data-manager:language-set-list.delete', { name: pack.title })}
            onClick={(e) => { e.stopPropagation(); onDelete(pack.id); }}
          >
            <Icon name="x" />
          </IconButton>
        )}
      />
    );
  };

  return (
    <Stack gap="xs">
      <Button variant="secondary" fullWidth icon={<Icon name="plus" />} onClick={onNew}>{t('language-names:page.new-pack')}</Button>
      <Button variant="secondary" fullWidth icon={<Icon name="package" />} disabled={!canPackage} onClick={onPackage}>
        {t('data-manager:names-packs.package')}
      </Button>
      <Button variant="secondary" fullWidth icon={<Icon name="copy" />} disabled={!canPackage} onClick={onFromPatch}>
        {t('data-manager:names-packs.from-patch')}
      </Button>
      <Button variant="secondary" fullWidth icon={<Icon name="download" />} onClick={onImport}>
        {t('data-manager:names-packs.import')}
      </Button>
      {importError && <Status tone="danger">{importError}</Status>}
      {packs.length === 0 && <EmptyState message={t('data-manager:names-packs.none')} />}
      {packs.map(rowOf)}
    </Stack>
  );
};

export { NamesPackList };
