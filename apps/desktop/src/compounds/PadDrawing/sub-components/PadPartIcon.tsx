/* @layer renderer-components @kind component */
import { Svg } from '@drizztdourden08/tessera/primitives';
import { ICON_BOX, ICON_SPOT } from '../PadDrawing.constants';
import type { PadPartIconProps } from '../PadDrawing.type';
import { PART_ART } from './pad-part-art.constants';

const PadPartIcon = ({ part, look, state, className }: PadPartIconProps) => {
  const Art = PART_ART[part.kind];
  return (
    <Svg className={['pad-drawing', className].filter(Boolean).join(' ')} viewBox={ICON_BOX} aria-hidden="true">
      <Art part={part} look={look} spot={ICON_SPOT[part.kind]} state={state} />
    </Svg>
  );
};

export { PadPartIcon };
