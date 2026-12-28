/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { ALL_KEY_PLACES } from '@app/input/key-places';
import { UnitBox } from '../../../primitives/UnitBox';
import type { OtherKeysProps } from '../KeyboardDrawing.type';
import { KeyCap } from './KeyCap';

const OtherKeys = ({ codes }: OtherKeysProps) => (
  <Box className="key-set__others">
    {codes.map((code) => {
      const place = ALL_KEY_PLACES.get(code);
      return place
        ? <UnitBox key={code} as="span" w={place.w} className="key-set__other"><KeyCap cap={place.cap} held /></UnitBox>
        : <Text key={code} as="span" className="key-set__code">{code}</Text>;
    })}
  </Box>
);

export { OtherKeys };
