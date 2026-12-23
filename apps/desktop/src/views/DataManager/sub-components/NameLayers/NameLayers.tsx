/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Field, Icon, Inline, Select, Spinner, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { useLayerActions } from './behavior/useLayerActions';
import { useLayerOrder } from './behavior/useLayerOrder';
import { useLayerState } from './behavior/useLayerState';
import { useTrackerNames } from './behavior/useTrackerNames';
import type { NameLayersProps } from './NameLayers.type';
import { FitReport } from './sub-components/FitReport';
import { LayerApplyBar } from './sub-components/LayerApplyBar';
import { LayerList } from './sub-components/LayerList';
import { PackNames } from './sub-components/PackNames';
import { PackUse } from './sub-components/PackUse';

const NameLayers = ({ packId, packs, onSetCreated }: NameLayersProps) => {
  const t = useT();
  const { profiles, profile, setProfileId, isOn, order, add, remove, raise, changed } = useLayerOrder(packId);
  const { setName, setBase, report, coverage, loading } = useLayerState(profile?.language, order, packs);
  const { busy, status, apply, switchOff, copyToSet, exportPack } = useLayerActions({ packId, profile, order, onSetCreated });
  const { trackerNames, setTrackerNames } = useTrackerNames(profile?.id ?? null);
  const titleOf = (id: string): string => packs.find((pack) => pack.id === id)?.title ?? id;

  return (
    <Stack gap="md">
      <Inline gap="sm" justify="between" align="center">
        <Text variant="title">{titleOf(packId)}</Text>
        <Button variant="secondary" icon={<Icon name="download" />} disabled={busy} onClick={() => { void exportPack(); }}>
          {t('data-manager:name-layers.export')}
        </Button>
      </Inline>
      <PackUse packId={packId} profileName={isOn ? profile?.name ?? null : null} busy={busy} onSwitchOff={switchOff} />
      <Field label={t('data-manager:name-layers.profile')}>
        <Select value={profile?.id ?? ''} onChange={(id) => setProfileId(id || null)}
          options={profiles.map((one) => ({ value: one.id, label: one.name }))} />
      </Field>
      <LayerList packs={packs} order={order} setName={setName} setBase={setBase} coverage={coverage} titleOf={titleOf}
        onAdd={add} onRemove={remove} onRaise={raise} />
      {loading && <Spinner />}
      {report && <FitReport report={report} />}
      <LayerApplyBar busy={busy} hasProfile={Boolean(profile)} changed={changed} canCopy={order.length > 0 && setName !== null}
        status={status} trackerNames={trackerNames} onTrackerNames={setTrackerNames} onApply={apply} onCopy={copyToSet} />
      <PackNames packId={packId} packs={packs} />
    </Stack>
  );
};

export { NameLayers };
