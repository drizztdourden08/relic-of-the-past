/* @layer renderer-app @kind component */
import type { CSSProperties } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import type { UnitBoxProps } from './UnitBox.type';
import './UnitBox.css';

const UnitBox = (props: UnitBoxProps) => {
  const { w, h = 1, at, as, className, children } = props;
  const place = { '--unit-w': w, '--unit-h': h, '--unit-x': at?.x, '--unit-y': at?.y } as CSSProperties;

  return (
    <Box as={as} className={['unit-box', className].filter(Boolean).join(' ')} data-placed={at ? '' : undefined} style={place}>
      {children}
    </Box>
  );
};

export { UnitBox };
