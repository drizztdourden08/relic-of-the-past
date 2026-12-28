/* @layer renderer-components @kind component */
import type { CSSProperties } from 'react';
import { Box, Shortcut, Text } from '@drizztdourden08/tessera/primitives';
import { ALL_KEY_PLACES } from '@app/input/key-places';
import type { OtherKeysProps } from '../KeyboardDrawing.type';

const OtherKeys = ({ codes }: OtherKeysProps) => (
  <Box className="key-set__others">
    {codes.map((code) => {
      const place = ALL_KEY_PLACES.get(code);
      return place ? (
        <Box key={code} as="span" className="key-set__other" style={{ '--key-w': place.w } as CSSProperties}>
          <Shortcut keys={place.cap} state="pressed" className="key-set__cap" fill />
        </Box>
      ) : <Text key={code} as="span" className="key-set__code">{code}</Text>;
    })}
  </Box>
);

export { OtherKeys };
