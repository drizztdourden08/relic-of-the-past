/* @layer renderer-widgets @kind component */
import type { WidgetMeta } from '@drizztdourden08/brock-react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ControlsWidgetContent, ControlsWidgetSettings } from '@app/views/ControlsWidget';

const meta: WidgetMeta = {
  label: msg('widgets:controls.label'),
  padding: 'none',
  icon: 'gamepad-2',
  order: 10,
  defaultSide: 'right',
  defaultDockedSize: 320,
  defaultFloatingSize: { width: 340, height: 360 },
  context: 'game',
  settings: ControlsWidgetSettings,
};

const ControlsWidget = () => <ControlsWidgetContent />;

export default ControlsWidget;
export { meta };
