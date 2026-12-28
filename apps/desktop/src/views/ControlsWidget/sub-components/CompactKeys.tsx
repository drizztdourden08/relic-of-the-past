/* @layer renderer-widgets @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { KeyCap } from '@app/compounds/KeyboardDrawing';
import { ALL_KEY_PLACES } from '@app/input/key-places';
import { WIDE_KEY } from '../ControlsWidget.constants';
import type { CompactKeysProps } from '../ControlsWidget.type';

const CompactKeys = ({ used, pressed, shown }: CompactKeysProps) => {
  const codes = shown === 'all' ? [...new Set([...used, ...pressed])] : pressed;
  return codes.map((code) => {
    const place = ALL_KEY_PLACES.get(code);
    const isWide = place !== undefined && place.w > WIDE_KEY;
    return (
      <Box key={code} as="li" className="compact-input__key" data-wide={isWide || undefined}>
        {place
          ? <KeyCap cap={place.cap} held={pressed.includes(code)} />
          : <Text as="span" className="compact-input__word">{code}</Text>}
      </Box>
    );
  });
};

export { CompactKeys };
