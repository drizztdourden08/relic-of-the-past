/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Field, Select, Spinner, Stack } from '@drizztdourden08/tessera/primitives';
import { useLayerActions } from './behavior/useLayerActions';
import { useLayerOrder } from './behavior/useLayerOrder';
import { useLayerState } from './behavior/useLayerState';
import { useTrackerNames } from './behavior/useTrackerNames';
import type { NameLayersProps } from './NameLayers.type';
import { FitReport } from './sub-components/FitReport';
import { LayerApplyBar } from './sub-components/LayerApplyBar';
import { LayerList } from './sub-components/LayerList';
import { PackNames } from './sub-components/PackNames';

const NameLayers = ({ packId, packs, onSetCreated }: NameLayersProps) => {
  const t = useT();
  const { profiles, profile, setProfileId, order, add, remove, raise, changed } = useLayerOrder(packId, packs);
  const { setName, setBase, report, coverage, loading } = useLayerState(profile?.language, order, packs);
  const { busy, status, apply, copyToSet } = useLayerActions({ profile, order, onSetCreated });
  const { trackerNames, setTrackerNames } = useTrackerNames(profile?.id ?? null);
  const titleOf = (id: string): string => packs.find((pack) => pack.id === id)?.title ?? id;

  return (
    <Stack gap="md">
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
