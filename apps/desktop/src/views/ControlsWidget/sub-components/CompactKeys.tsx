/* @layer renderer-widgets @kind component */
import type { CSSProperties } from 'react';
import { Box, Shortcut, Text } from '@drizztdourden08/tessera/primitives';
import { ALL_KEY_PLACES } from '@app/input/key-places';
import { WIDE_KEY } from '../ControlsWidget.constants';
import type { CompactKeysProps } from '../ControlsWidget.type';

const CompactKeys = ({ used, pressed, shown }: CompactKeysProps) => {
  const codes = shown === 'all' ? [...new Set([...used, ...pressed])] : pressed;
  return codes.map((code) => {
    const place = ALL_KEY_PLACES.get(code);
    const held = pressed.includes(code);
    return (
      <Box key={code} as="li" className="compact-input__key" style={{ '--key-span': (place?.w ?? 1) > WIDE_KEY ? 2 : 1 } as CSSProperties}>
        {place
          ? <Shortcut keys={place.cap} state={held ? 'pressed' : 'idle'} className="compact-input__cap" fill />
          : <Text as="span" className="compact-input__word">{code}</Text>}
      </Box>
    );
  });
};

export { CompactKeys };
