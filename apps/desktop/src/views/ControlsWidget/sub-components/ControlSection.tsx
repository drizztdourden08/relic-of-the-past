/* @layer renderer-widgets @kind component */
import { Box, Grid, SectionHeader } from '@drizztdourden08/tessera/primitives';
import { TILE_MIN_WIDTH } from '../ControlsWidget.constants';
import type { ControlSectionProps } from '../ControlsWidget.type';
import { ControlTile } from './ControlTile';

const ControlSection = (props: ControlSectionProps) => {
  const { section, pressed } = props;
  return (
    <Box className="controls-widget__section">
      {section.title && <SectionHeader title={section.title} />}
      <Grid minColWidth={TILE_MIN_WIDTH} gap="xs">
        {section.controls.map((control) => <ControlTile key={control.id} control={control} pressed={pressed.has(control.id)} />)}
      </Grid>
    </Box>
  );
};

export { ControlSection };
