/* @layer renderer-components @kind component */
import { SvgCircle, SvgGroup } from '@drizztdourden08/tessera/primitives';
import { HALO_ROOM } from '../PadDrawing.constants';
import type { PadPartProps } from '../PadDrawing.type';
import { PadGlyph } from './PadGlyph';

const PadButton = ({ part, spot, state }: PadPartProps) => (
  <SvgGroup data-lit={state?.pressed ? '' : undefined}>
    <SvgCircle className="pad-drawing__halo" cx={spot.x} cy={spot.y} r={spot.r + HALO_ROOM} />
    <PadGlyph part={part} spot={spot} />
  </SvgGroup>
);

export { PadButton };
