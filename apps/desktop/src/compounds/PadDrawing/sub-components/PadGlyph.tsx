/* @layer renderer-components @kind component */
import { SvgImage } from '@drizztdourden08/brock-input/renderer';
import { SvgCircle } from '@drizztdourden08/tessera/primitives';
import type { PadGlyphProps } from '../PadDrawing.type';

const PadGlyph = ({ part, spot }: PadGlyphProps) => {
  const { x, y, r } = spot;
  if (part.glyph === '') return <SvgCircle className="pad-drawing__blank" cx={x} cy={y} r={r} />;
  return <SvgImage href={part.glyph} x={x - r} y={y - r} width={r * 2} height={r * 2} />;
};

export { PadGlyph };
