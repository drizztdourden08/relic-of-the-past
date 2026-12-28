/* @layer renderer-widgets @kind component */
import { useInputDisplay } from '@app/input-display';
import { useControlsPrefs } from './behavior/useControlsPrefs';
import { LiveView } from './sub-components/LiveView';

const ControlsWidgetContent = () => {
  const display = useInputDisplay();
  const [prefs] = useControlsPrefs();
  return <LiveView display={display} prefs={prefs} />;
};

export { ControlsWidgetContent };
