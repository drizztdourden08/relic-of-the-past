/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Checkbox, Inline, Status } from '@drizztdourden08/tessera/primitives';
import type { LayerApplyBarProps } from './LayerApplyBar.type';

const LayerApplyBar = (props: LayerApplyBarProps) => {
  const t = useT();
  const { busy, hasProfile, changed, canCopy, status, trackerNames, onTrackerNames, onApply, onCopy } = props;

  return (
    <>
      <Checkbox checked={trackerNames} onChange={onTrackerNames} disabled={!hasProfile}
        label={t('data-manager:name-layers.trackers')} help={t('data-manager:name-layers.trackers-help')} />
      <Inline gap="sm" align="center" wrap>
        <Button variant="primary" disabled={busy || !hasProfile || !changed} loading={busy} onClick={() => { void onApply(); }}>
          {t('data-manager:name-layers.use')}
        </Button>
        <Button variant="secondary" disabled={busy || !canCopy} onClick={() => { void onCopy(); }}>
          {t('data-manager:name-layers.copy')}
        </Button>
        {status && <Status tone="neutral">{status}</Status>}
      </Inline>
    </>
  );
};

export { LayerApplyBar };
