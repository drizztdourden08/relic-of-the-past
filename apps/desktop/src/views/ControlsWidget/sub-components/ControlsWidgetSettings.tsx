/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ControlMenuRow } from '@drizztdourden08/tessera/composites';
import { SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { useControlsPrefs } from '../behavior/useControlsPrefs';
import type { ControlsView } from '../ControlsWidget.type';
import { CompactRows } from './CompactRows';
import { ControllerRows } from './ControllerRows';
import { viewOptions } from './ControlsWidgetSettings.constants';
import { DeviceRow } from './DeviceRow';

const ControlsWidgetSettings = () => {
  const t = useT();
  const [prefs, setPref] = useControlsPrefs();
  const rows = { prefs, setPref };

  return (
    <>
      <ControlMenuRow label={t('widgets:controls.view.label')}>
        <SegmentedControl<ControlsView> value={prefs.view} options={viewOptions(t)} onChange={(view) => setPref('view', view)} />
      </ControlMenuRow>
      {prefs.view !== 'mapping' && <DeviceRow {...rows} />}
      {prefs.view === 'controller' && <ControllerRows {...rows} />}
      {prefs.view === 'compact' && <CompactRows {...rows} />}
    </>
  );
};

export { ControlsWidgetSettings };
