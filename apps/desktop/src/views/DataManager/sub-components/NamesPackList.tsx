/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, EmptyState, Icon, IconButton, Stack } from '@drizztdourden08/tessera/primitives';
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import { HookshopChip } from '@app/compounds/HookshopChip';
import type { NamesPackListProps } from './NamesPackList.type';

const NamesPackList = (props: NamesPackListProps) => {
  const t = useT();
  const { packs, selected, canPackage, isInstalled, onSelect, onDelete, onPackage } = props;

  return (
    <Stack gap="xs">
      <Button variant="secondary" fullWidth icon={<Icon name="package" />} disabled={!canPackage} onClick={onPackage}>
        {t('data-manager:names-packs.package')}
      </Button>
      {packs.length === 0 && <EmptyState message={t('data-manager:names-packs.none')} />}
      {packs.map((pack) => (
        <ListItemRow
          key={pack.id}
          icon={<Icon name="tag" />}
          name={pack.title}
          meta={t('data-manager:names-packs.meta', { count: pack.count, languages: pack.languages.join(', ') })}
          columns={isInstalled(pack.id) ? [{ primary: <HookshopChip />, align: 'end' }] : undefined}
          selected={selected === pack.id}
          onClick={() => onSelect(pack.id)}
          action={
            <IconButton
              variant="ghost"
              size="sm"
              label={isInstalled(pack.id) ? t('data-manager:language-set-list.uninstall') : t('data-manager:language-set-list.delete')}
              onClick={(e) => { e.stopPropagation(); onDelete(pack.id); }}
            >
              <Icon name="x" />
            </IconButton>
          }
        />
      ))}
    </Stack>
  );
};

export { NamesPackList };
