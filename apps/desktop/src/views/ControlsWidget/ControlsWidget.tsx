/* @layer renderer-widgets @kind component */
import { useInputDisplay } from '@app/input-display';
import { useControlsPrefs } from './behavior/useControlsPrefs';
import { CompactView } from './sub-components/CompactView';
import { ControllerView } from './sub-components/ControllerView';
import { MappingView } from './sub-components/MappingView';
import './ControlsWidget.css';
import './sub-components/LiveInput.css';

const ControlsWidgetContent = () => {
  const display = useInputDisplay();
  const [prefs] = useControlsPrefs();
  if (prefs.view === 'controller') return <ControllerView display={display} prefs={prefs} />;
  if (prefs.view === 'compact') return <CompactView display={display} prefs={prefs} />;
  return <MappingView display={display} />;
};

export { ControlsWidgetContent };
