/* @layer renderer-widgets @kind component */
import type { LiveViewProps } from '../ControlsWidget.type';
import { CompactView } from './CompactView';
import { ControllerView } from './ControllerView';
import { MappingView } from './MappingView';
import '../ControlsWidget.css';
import './LiveInput.css';

const LiveView = ({ display, prefs }: LiveViewProps) => {
  if (prefs.view === 'controller') return <ControllerView display={display} prefs={prefs} />;
  if (prefs.view === 'compact') return <CompactView display={display} prefs={prefs} />;
  return <MappingView display={display} />;
};

export { LiveView };
