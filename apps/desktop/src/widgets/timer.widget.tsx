/* @layer renderer-widgets @kind component */
import type { WidgetMeta } from '@drizztdourden08/brock-react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { TimerWidgetContent, TimerWidgetSettings } from '@app/views/TimerWidget';

const meta: WidgetMeta = {
  label: msg('widgets:timer.label'),
  padding: 'none',
  icon: 'clock',
  order: 9,
  defaultSide: 'right',
  defaultDockedSize: 240,
  defaultFloatingSize: { width: 260, height: 340 },
  settings: TimerWidgetSettings,
};

const TimerWidget = () => <TimerWidgetContent />;

export default TimerWidget;
export { meta };
