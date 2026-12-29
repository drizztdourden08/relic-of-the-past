/* @layer renderer-components @kind logic */
import { createElement } from 'react';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { ControlsTabDef } from '@drizztdourden08/brock-input/renderer';
import { DirectionsTab } from './DirectionsTab';
import type { DirectionsTabProps } from './directions-tab.type';

const directionsTab = (props: DirectionsTabProps, t: I18n['t']): ControlsTabDef => ({
  id: 'directions',
  label: t('profiles:controls.tabs.directions'),
  kind: 'custom',
  render: () => createElement(DirectionsTab, props),
});

export { directionsTab };
