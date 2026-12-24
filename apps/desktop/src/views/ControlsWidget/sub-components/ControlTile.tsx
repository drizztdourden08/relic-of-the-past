/* @layer renderer-widgets @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { InputGlyph } from '@app/compounds/InputGlyph';
import type { ControlTileProps } from '../ControlsWidget.type';

const ControlTile = (props: ControlTileProps) => {
  const { control, pressed } = props;
  return (
    <Box className="controls-widget__tile" data-pressed={pressed}>
      <InputGlyph binding={control.binding} icon={control.icon} showLabel={false} />
      <Text as="span" className="controls-widget__name">{control.label}</Text>
    </Box>
  );
};

export { ControlTile };
