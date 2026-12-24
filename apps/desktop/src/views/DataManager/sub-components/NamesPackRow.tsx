/* @layer renderer-components @kind component */
import type { MouseEvent } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Icon, IconButton, Inline, Tag } from '@drizztdourden08/tessera/primitives';
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import { HookshopChip } from '@app/compounds/HookshopChip';
import type { NamesPackRowProps } from './NamesPackRow.type';

const NamesPackRow = (props: NamesPackRowProps) => {
  const { pack, selected, used, installed, onSelect, onDelete } = props;
  const t = useT();
  const handleDelete = (event: MouseEvent): void => {
    event.stopPropagation();
    onDelete(pack.id);
  };

  const chips = (
    <Inline gap="xs">
      {used && <Tag variant="urgency" color="success">{t('data-manager:names-packs.in-use')}</Tag>}
      {pack.builtin && <Tag>{t('data-manager:names-packs.builtin')}</Tag>}
      {!pack.builtin && installed && <HookshopChip />}
    </Inline>
  );

  const label = installed
    ? t('data-manager:language-set-list.uninstall', { name: pack.title })
    : t('data-manager:language-set-list.delete', { name: pack.title });

  return (
    <ListItemRow
      icon={<Icon name="tag" />}
      name={pack.title}
      meta={t('data-manager:names-packs.meta', { count: pack.count, languages: pack.languages.map((one) => one.label).join(', ') })}
      columns={[{ primary: chips, align: 'end' }]}
      selected={selected}
      onClick={() => onSelect(pack.id)}
      action={pack.builtin ? undefined : (
        <IconButton variant="ghost" size="sm" label={label} onClick={handleDelete}><Icon name="x" /></IconButton>
      )}
    />
  );
};

export { NamesPackRow };
