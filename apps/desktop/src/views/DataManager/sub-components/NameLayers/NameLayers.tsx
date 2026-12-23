/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Card, Checkbox, Field, Icon, IconButton, Inline, Select, Spinner, Stack, Status, Text } from '@drizztdourden08/tessera/primitives';
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import { useLayerActions } from './behavior/useLayerActions';
import { useLayerOrder } from './behavior/useLayerOrder';
import { useLayerState } from './behavior/useLayerState';
import { useTrackerNames } from './behavior/useTrackerNames';
import type { NameLayersProps } from './NameLayers.type';
import { FitReport } from './sub-components/FitReport';

const NameLayers = ({ packId, packs, onSetCreated }: NameLayersProps) => {
  const t = useT();
  const { profiles, profile, setProfileId, order, add, remove, raise, changed } = useLayerOrder(packId);
  const { setName, report, coverage, loading } = useLayerState(profile?.language, order);
  const { busy, status, apply, copyToSet, exportPack } = useLayerActions({ packId, profile, order, onSetCreated });
  const { trackerNames, setTrackerNames } = useTrackerNames(profile?.id ?? null);
  const titleOf = (id: string): string => packs.find((pack) => pack.id === id)?.title ?? id;
  const shown = [...order].reverse();
  const free = packs.filter((pack) => !order.includes(pack.id));

  return (
    <Stack gap="md">
      <Inline gap="sm" justify="between" align="center">
        <Text variant="title">{titleOf(packId)}</Text>
        <Button variant="secondary" icon={<Icon name="download" />} disabled={busy} onClick={() => { void exportPack(); }}>
          {t('data-manager:name-layers.export')}
        </Button>
      </Inline>
      <Field label={t('data-manager:name-layers.profile')}>
        <Select value={profile?.id ?? ''} onChange={(id) => setProfileId(id || null)}
          options={profiles.map((one) => ({ value: one.id, label: one.name }))} />
      </Field>
      <Card title={t('data-manager:name-layers.layers')} level={4}>
        <Stack gap="xs">
          {shown.map((id, at) => (
            <ListItemRow key={id} lead={<Text mono numeric>{shown.length - at}</Text>} icon={<Icon name="tag" />} name={titleOf(id)}
              meta={coverage[id]
                ? t('data-manager:name-layers.pack-meta', { count: coverage[id].count, found: coverage[id].found })
                : t('data-manager:name-layers.pack-missing')}
              actionVisibility="always"
              action={(
                <Inline gap="xs">
                  <IconButton variant="ghost" size="sm" label={t('data-manager:name-layers.raise')} disabled={at === 0} onClick={() => raise(id)}>
                    <Icon name="arrow-up" />
                  </IconButton>
                  <IconButton variant="ghost" size="sm" label={t('data-manager:name-layers.remove')} onClick={() => remove(id)}>
                    <Icon name="x" />
                  </IconButton>
                </Inline>
              )} />
          ))}
          <ListItemRow lead={<Text mono numeric>0</Text>} icon={<Icon name="languages" />} name={setName ?? t('data-manager:name-layers.no-set')}
            meta={t('data-manager:name-layers.set-meta')} />
          {free.length > 0 && (
            <Select value="" placeholder={t('data-manager:name-layers.add')} onChange={(id) => { if (id) add(id); }}
              options={free.map((pack) => ({ value: pack.id, label: pack.title }))} />
          )}
        </Stack>
      </Card>
      {loading && <Spinner />}
      {report && <FitReport report={report} />}
      <Checkbox checked={trackerNames} onChange={setTrackerNames} disabled={!profile}
        label={t('data-manager:name-layers.trackers')} help={t('data-manager:name-layers.trackers-help')} />
      <Inline gap="sm" align="center" wrap>
        <Button variant="primary" disabled={busy || !profile || !changed} loading={busy} onClick={() => { void apply(); }}>
          {t('data-manager:name-layers.use')}
        </Button>
        <Button variant="secondary" disabled={busy || order.length === 0 || setName === null} onClick={() => { void copyToSet(); }}>
          {t('data-manager:name-layers.copy')}
        </Button>
        {status && <Status tone="neutral">{status}</Status>}
      </Inline>
    </Stack>
  );
};

export { NameLayers };
