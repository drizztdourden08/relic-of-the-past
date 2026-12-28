/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ConfirmIconButton, ItemList } from '@drizztdourden08/tessera/composites';
import { Button, Callout, Flex, Icon, IconButton, Stack, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import { packSize } from '../behavior/pack-size';
import type { StudioPack } from '../SpriteStudio.type';
import type { PackListProps } from './PackList.type';

const stateKey = (pack: StudioPack) => {
  if (!pack.on) return 'views-sprite-studio:packs.state.off' as const;
  return pack.edited ? ('views-sprite-studio:packs.state.edited' as const) : ('views-sprite-studio:packs.state.on' as const);
};

const PackList = ({ packs, selectedId, onSelect, onCreate, onMove, onToggle, onRemove, onPackage }: PackListProps) => {
  const t = useT();
  const chosen = packs.find((pack) => pack.id === selectedId);
  const mineCount = packs.filter((pack) => pack.origin === 'mine').length;
  const mine = t('views-sprite-studio:packs.group.mine', { count: mineCount });
  const shop = t('views-sprite-studio:packs.group.hookshop', { count: packs.length - mineCount });
  const groups = useMemo(() => [{ name: mine }, { name: shop }], [mine, shop]);

  const inUse = useMemo(() => packs.filter((pack) => pack.on).map((pack) => pack.id), [packs]);

  const render = useCallback((pack: StudioPack) => ({
    meta: t('views-sprite-studio:packs.meta', { count: packSize(pack), state: t(stateKey(pack)) }),
    icon: pack.on ? <Text variant="caption" mono>{inUse.indexOf(pack.id) + 1}</Text> : undefined,
  }), [inUse, t]);

  const rowActions = useCallback((pack: StudioPack) => (
    <Toggle size="sm" checked={pack.on} aria-label={t('views-sprite-studio:packs.turnOn', { name: pack.name })} onChange={(on) => onToggle(pack.id, on)} />
  ), [onToggle, t]);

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
      <Callout
        tone="info"
        variant="footnote"
        action={chosen && (
          <Flex gap="2xs">
            <IconButton size="sm" variant="ghost" disabled={packs[0] === chosen} label={t('views-sprite-studio:packs.moveUp', { name: chosen.name })} onClick={() => onMove(chosen.id, -1)}>
              <Icon name="arrow-up" />
            </IconButton>
            <IconButton size="sm" variant="ghost" disabled={packs.at(-1) === chosen} label={t('views-sprite-studio:packs.moveDown', { name: chosen.name })} onClick={() => onMove(chosen.id, 1)}>
              <Icon name="arrow-down" />
            </IconButton>
            <ConfirmIconButton
              key={chosen.id}
              size="sm"
              icon={<Icon name="trash-2" />}
              label={t('views-sprite-studio:previews.remove', { name: chosen.name })}
              confirmLabel={t('hud-editor:palette.remove-confirm')}
              cancelLabel={t('hud-editor:palette.keep')}
              onConfirm={() => onRemove(chosen.id)}
            />
          </Flex>
        )}
      >
        {t('views-sprite-studio:packs.orderNote')}
      </Callout>
    </Stack>
  );
};

export { PackList };
