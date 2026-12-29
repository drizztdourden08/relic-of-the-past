/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { SettingsLayout, composeLockCauses } from '@drizztdourden08/brock-react';
import { DEFAULT_SETTINGS } from '@rotp/game-core';
import { isSettingDisabled } from '@app/settings-controls/is-setting-disabled';
import { LOCK_CAUSE_PROVIDERS } from '@app/settings-controls/lock-causes';
import { lockOverlay } from '@app/settings-controls/lock-overlay';
import { withOwnRows } from '@app/settings-controls/own-row-sections';
import { renderSettingControl } from '@app/settings-controls/render-setting-control';
import { DIRECTIONS_SECTIONS } from './directions-sections.constants';
import type { DirectionsTabProps } from './directions-tab.type';

const DirectionsTab = (props: DirectionsTabProps) => {
  const { settings, onChange } = props;
  const sections = useMemo(() => withOwnRows(DIRECTIONS_SECTIONS), []);
  return (
    <SettingsLayout
      sections={sections}
      settings={settings}
      defaults={DEFAULT_SETTINGS}
      onChange={onChange}
      renderControl={renderSettingControl}
      isDisabled={isSettingDisabled}
      lockCauseOf={composeLockCauses(LOCK_CAUSE_PROVIDERS)}
      lockOverlay={lockOverlay}
    />
  );
};

export { DirectionsTab };
