/* @layer renderer-components @kind component */
import { useId } from 'react';
import { SvgCircle, SvgClipPath, SvgGroup, SvgRect } from '@drizztdourden08/tessera/primitives';
import { HALO_ROOM } from '../PadDrawing.constants';
import type { PadPartProps } from '../PadDrawing.type';
import { PadGlyph } from './PadGlyph';

const PadTrigger = ({ part, spot, state }: PadPartProps) => {
  const id = useId();
  const { x, y } = spot;
  const r = spot.r + HALO_ROOM;
  const depth = Math.min(1, Math.max(0, state?.value ?? 0));
  const filled = depth * r * 2;

  return (
    <SvgGroup data-lit={depth > 0 ? '' : undefined}>
      <SvgClipPath id={id}><SvgRect x={x - r} y={y + r - filled} width={r * 2} height={filled} /></SvgClipPath>
      <SvgCircle className="pad-drawing__depth" cx={x} cy={y} r={r} clipPath={`url(#${id})`} />
      <SvgCircle className="pad-drawing__ring" cx={x} cy={y} r={r} />
      <PadGlyph part={part} spot={spot} />
    </SvgGroup>
  );
};

export { PadTrigger };
