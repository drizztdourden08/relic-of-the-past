/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout, EmptyState, Icon, IconButton, Inline, Stack, Tag } from '@drizztdourden08/tessera/primitives';
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import type { NamePackSummary } from '@rotp/languages';
import { HookshopChip } from '@app/compounds/HookshopChip';
import type { NamesPackListProps } from './NamesPackList.type';
import { ReplacePackQuestion } from './pack-work';
import { usePackUsers } from './usePackUsers';

const NamesPackList = (props: NamesPackListProps) => {
  const t = useT();
  const { packs, selected, canPackage, isInstalled, onSelect, onDelete, onPackage, onFromPatch, importing } = props;
  const usersOf = usePackUsers();

  const chipsOf = (pack: NamePackSummary) => (
    <Inline gap="xs">
      {usersOf(pack.id).length > 0 && <Tag variant="urgency" color="success">{t('data-manager:names-packs.in-use')}</Tag>}
      {pack.builtin && <Tag>{t('data-manager:names-packs.builtin')}</Tag>}
      {!pack.builtin && isInstalled(pack.id) && <HookshopChip />}
    </Inline>
  );

  const rowOf = (pack: NamePackSummary) => (
    <ListItemRow
      key={pack.id}
      icon={<Icon name="tag" />}
      name={pack.title}
      meta={t('data-manager:names-packs.meta', { count: pack.count, languages: pack.languages.map((one) => one.label).join(', ') })}
      columns={[{ primary: chipsOf(pack), align: 'end' }]}
      selected={selected === pack.id}
      onClick={() => onSelect(pack.id)}
      action={pack.builtin ? undefined : (
        <IconButton
          variant="ghost"
          size="sm"
          label={isInstalled(pack.id) ? t('data-manager:language-set-list.uninstall') : t('data-manager:language-set-list.delete')}
          onClick={(e) => { e.stopPropagation(); onDelete(pack.id); }}
        >
          <Icon name="x" />
        </IconButton>
      )}
    />
  );

  return (
    <Stack gap="xs">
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
      {packs.length === 0 && <EmptyState message={t('data-manager:names-packs.none')} />}
      {packs.map(rowOf)}
      <ReplacePackQuestion question={importing.question} />
    </Stack>
  );
};

export { NamesPackList };
