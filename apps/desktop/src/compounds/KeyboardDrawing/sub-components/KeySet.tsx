/* @layer renderer-components @kind component */
import type { CSSProperties } from 'react';
import { Box, Shortcut } from '@drizztdourden08/tessera/primitives';
import { keySetPlan } from '@app/input/key-places';
import type { KeySetProps } from '../KeyboardDrawing.type';
import { OtherKeys } from './OtherKeys';

const KeySet = ({ used, pressed }: KeySetProps) => {
  const { keys, columns, rows } = keySetPlan(used);
  return (
    <Box className="key-set">
      <Box className="key-set__keys" style={{ '--key-columns': columns, '--key-rows': rows } as CSSProperties}>
        {keys.map(({ code, cap, x, y, w, h }) => (
          <Box
            key={code}
            as="span"
            className="key-set__key"
            style={{ '--key-x': x, '--key-y': y, '--key-w': w, '--key-h': h } as CSSProperties}
          >
            <Shortcut keys={cap} state={pressed.includes(code) ? 'pressed' : 'idle'} className="key-set__cap" fill />
          </Box>
        ))}
      </Box>
      <OtherKeys codes={pressed.filter((code) => !used.includes(code))} />
    </Box>
  );
};

export { KeySet };
