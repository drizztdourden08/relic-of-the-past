/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { KeyboardLayout } from '@drizztdourden08/tessera/composites';
import type { KeyboardTarget } from '@drizztdourden08/tessera/composites';
import { targetOfCode } from '@app/input/key-places';
import { FitBox } from '../FitBox';
import { LARGEST_SCALE } from './KeyboardDrawing.constants';
import type { KeyboardDrawingProps } from './KeyboardDrawing.type';
import { KeySet } from './sub-components/KeySet';
import './KeyboardDrawing.css';

const targetsOf = (codes: readonly string[]): KeyboardTarget[] => codes.flatMap((code) => targetOfCode(code) ?? []);

const KeyboardDrawing = (props: KeyboardDrawingProps) => {
  const { used, pressed, label, block, className } = props;
  return (
    <Box as="figure" className={['keyboard-drawing', className].filter(Boolean).join(' ')} aria-label={label}>
      <FitBox limit={LARGEST_SCALE}>
        {block
          ? <KeyboardLayout size={block} pressed={targetsOf(pressed)} />
          : <KeySet used={used} pressed={pressed} />}
      </FitBox>
    </Box>
  );
};

export { KeyboardDrawing };
