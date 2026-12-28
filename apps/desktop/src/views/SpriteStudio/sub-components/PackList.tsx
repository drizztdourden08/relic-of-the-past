/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ItemList } from '@drizztdourden08/tessera/composites';
import { Button, Callout, Icon, IconButton, Stack, Toggle } from '@drizztdourden08/tessera/primitives';
import { packSize } from '../behavior/pack-size';
import type { StudioPack } from '../SpriteStudio.type';
import type { PackListProps } from './PackList.type';

const stateKey = (pack: StudioPack) => {
  if (!pack.on) return 'views-sprite-studio:packs.state.off' as const;
  return pack.edited ? ('views-sprite-studio:packs.state.edited' as const) : ('views-sprite-studio:packs.state.on' as const);
};

const PackList = ({ packs, selectedId, onSelect, onCreate, onMove, onToggle, onPackage }: PackListProps) => {
  const t = useT();
  const mine = t('views-sprite-studio:packs.group.mine');
  const shop = t('views-sprite-studio:packs.group.hookshop');
  const groups = useMemo(() => [{ name: mine }, { name: shop }], [mine, shop]);

  const render = useCallback((pack: StudioPack) => ({
    meta: t('views-sprite-studio:packs.meta', { order: packs.indexOf(pack) + 1, count: packSize(pack), state: t(stateKey(pack)) }),
  }), [packs, t]);

  const rowActions = useCallback((pack: StudioPack, row: { tabIndex?: number }) => (
    <>
      <IconButton size="xs" variant="ghost" tabIndex={row.tabIndex} label={t('views-sprite-studio:packs.moveUp', { name: pack.name })} onClick={() => onMove(pack.id, -1)}>
        <Icon name="arrow-up" />
      </IconButton>
      <IconButton size="xs" variant="ghost" tabIndex={row.tabIndex} label={t('views-sprite-studio:packs.moveDown', { name: pack.name })} onClick={() => onMove(pack.id, 1)}>
        <Icon name="arrow-down" />
      </IconButton>
      <Toggle size="sm" checked={pack.on} label={t('views-sprite-studio:packs.on')} onChange={(on) => onToggle(pack.id, on)} />
    </>
  ), [onMove, onToggle, t]);

  return (
    <Stack gap="md" className="sprite-studio__packs">
      <ItemList
        title={t('views-sprite-studio:packs.title')}
        showTitle={false}
        items={packs}
        getId={(pack) => pack.id}
        getName={(pack) => pack.name}
        render={render}
        groupBy={(pack) => (pack.origin === 'mine' ? mine : shop)}
        groups={groups}
        selectedId={selectedId}
        onSelect={onSelect}
        onCreate={onCreate}
        createLabel={t('views-sprite-studio:packs.new')}
        rowActions={rowActions}
        actionVisibility="always"
        filter
        filterPlaceholder={t('views-sprite-studio:packs.search')}
        empty={t('views-sprite-studio:packs.empty')}
      />
      <Button variant="secondary" fullWidth icon={<Icon name="package" />} onClick={onPackage}>
        {t('views-sprite-studio:packs.package')}
      </Button>
      <Callout tone="info" variant="footnote">{t('views-sprite-studio:packs.orderNote')}</Callout>
    </Stack>
  );
};

export { PackList };
