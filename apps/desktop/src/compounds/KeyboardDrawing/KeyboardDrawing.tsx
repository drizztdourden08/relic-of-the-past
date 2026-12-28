/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { FitBox } from '../FitBox';
import { LARGEST_SCALE } from './KeyboardDrawing.constants';
import type { KeyboardDrawingProps } from './KeyboardDrawing.type';
import { KeyBlock } from './sub-components/KeyBlock';
import { KeySet } from './sub-components/KeySet';
import './KeyboardDrawing.css';

const KeyboardDrawing = (props: KeyboardDrawingProps) => {
  const { used, pressed, label, block, className } = props;
  return (
    <Box as="figure" className={['keyboard-drawing', className].filter(Boolean).join(' ')} aria-label={label}>
      <FitBox limit={LARGEST_SCALE}>
        {block
          ? <KeyBlock size={block} pressed={pressed} />
          : <KeySet used={used} pressed={pressed} />}
      </FitBox>
    </Box>
  );
};

export { KeyboardDrawing };
