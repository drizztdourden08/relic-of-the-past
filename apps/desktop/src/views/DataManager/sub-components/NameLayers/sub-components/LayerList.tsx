/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Card, Icon, IconButton, Inline, Select, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import { layerMeta } from '../behavior/layer-meta';
import type { LayerListProps } from './LayerList.type';

const LayerList = ({ packs, order, setName, setBase, coverage, titleOf, onAdd, onRemove, onRaise }: LayerListProps) => {
  const t = useT();
  const shown = [...order].reverse();
  const free = packs.filter((pack) => !order.includes(pack.id));

  return (
    <Card title={t('data-manager:name-layers.layers')} level={4}>
      <Stack gap="xs">
        {shown.map((id, at) => (
          <ListItemRow key={id} lead={<Text mono numeric>{shown.length - at}</Text>} icon={<Icon name="tag" />} name={titleOf(id)}
            meta={layerMeta(coverage[id], setBase, t)}
            actionVisibility="always"
            action={(
              <Inline gap="xs">
                <IconButton variant="ghost" size="sm" label={t('data-manager:name-layers.raise', { name: titleOf(id) })}
                  disabled={at === 0} onClick={() => onRaise(id)}>
                  <Icon name="arrow-up" />
                </IconButton>
                <IconButton variant="ghost" size="sm" label={t('data-manager:name-layers.remove', { name: titleOf(id) })}
                  onClick={() => onRemove(id)}>
                  <Icon name="x" />
                </IconButton>
              </Inline>
            )} />
        ))}
        <ListItemRow lead={<Text mono numeric>0</Text>} icon={<Icon name="languages" />} name={setName ?? t('data-manager:name-layers.no-set')}
          meta={t('data-manager:name-layers.set-meta')} />
        {free.length > 0 && (
          <Select value="" placeholder={t('data-manager:name-layers.add')} onChange={(id) => { if (id) onAdd(id); }}
            options={free.map((pack) => ({ value: pack.id, label: pack.title }))} />
        )}
      </Stack>
    </Card>
  );
};

export { LayerList };
