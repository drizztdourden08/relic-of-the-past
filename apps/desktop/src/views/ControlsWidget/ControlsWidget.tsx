/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, EmptyState } from '@drizztdourden08/tessera/primitives';
import { sectionsForDevice } from './behavior/sections-for-device';
import { useControlSections } from './behavior/useControlSections';
import { usePressedControls } from './behavior/usePressedControls';
import { ControlSection } from './sub-components/ControlSection';
import './ControlsWidget.css';

const ControlsWidgetContent = () => {
  const t = useT();
  const sections = useControlSections();
  const { ids, device } = usePressedControls(sections);

  if (sections.every(({ controls }) => controls.length === 0)) return <EmptyState message={t('widgets:controls.empty')} />;

  return (
    <Box className="controls-widget">
      {sectionsForDevice(sections, device).map((section) => <ControlSection key={section.id} section={section} pressed={ids} />)}
    </Box>
  );
};

export { ControlsWidgetContent };
