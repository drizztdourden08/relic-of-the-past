/* @layer renderer-components @kind component */
import { Box, Svg, SvgPath } from '@drizztdourden08/tessera/primitives';
import { drawnSpot, PAD_SHAPES } from '@app/input/pad-art';
import type { PadDrawingProps } from './PadDrawing.type';
import { PART_ART } from './sub-components/pad-part-art.constants';
import { PadExtras } from './sub-components/PadExtras';
import './PadDrawing.css';

const PadDrawing = (props: PadDrawingProps) => {
  const { look, parts, state, label, extras = [], className } = props;
  const { box, outline } = PAD_SHAPES[look];

  return (
    <Box as="figure" className={['pad-drawing', className].filter(Boolean).join(' ')} aria-label={label}>
      <Svg className="pad-drawing__art" viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} aria-hidden="true">
        <SvgPath className="pad-drawing__outline" d={outline} />
        {parts.map((part) => {
          const spot = drawnSpot(part, look);
          const Art = PART_ART[part.kind];
          return spot && <Art key={part.anchor} part={part} spot={spot} look={look} state={state[part.anchor]} />;
        })}
        <PadExtras extras={extras} />
      </Svg>
    </Box>
  );
};

export { PadDrawing };
