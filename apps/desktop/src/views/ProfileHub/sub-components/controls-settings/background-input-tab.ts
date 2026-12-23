/* @layer renderer-components @kind logic */
import { createElement } from 'react';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { ControlsTabDef } from '@drizztdourden08/brock-input/renderer';
import { BackgroundInputTab } from './BackgroundInputTab';
import type { BackgroundInputTabProps } from './background-input-tab.type';

const backgroundInputTab = (props: BackgroundInputTabProps, t: I18n['t']): ControlsTabDef => ({
  id: 'background',
  label: t('profiles:controls.tabs.background'),
  kind: 'custom',
  render: () => createElement(BackgroundInputTab, props),
});

export { backgroundInputTab };
