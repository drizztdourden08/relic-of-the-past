/* @layer renderer-widgets @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, EmptyState } from '@drizztdourden08/tessera/primitives';
import { pressedIds } from '../behavior/pressed-ids';
import { sectionsForDevice } from '../behavior/sections-for-device';
import { useControlSections } from '../behavior/useControlSections';
import type { LiveViewProps } from '../ControlsWidget.type';
import { ControlSection } from './ControlSection';
import './MappingView.css';

const MappingView = ({ display }: Pick<LiveViewProps, 'display'>) => {
  const t = useT();
  const { keys, readings, mapping, active } = display;
  const sections = useControlSections(mapping);
  const controls = useMemo(() => sections.flatMap((section) => section.controls), [sections]);
  const pressed = pressedIds(controls, { keys, readings, mapping });

  if (controls.length === 0) return <EmptyState message={t('widgets:controls.empty')} />;

  return (
    <Box className="controls-widget">
      {sectionsForDevice(sections, active).map((section) => <ControlSection key={section.id} section={section} pressed={pressed} />)}
    </Box>
  );
};

export { MappingView };
