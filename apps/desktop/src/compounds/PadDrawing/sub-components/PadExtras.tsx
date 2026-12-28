/* @layer renderer-components @kind component */
import { SvgGroup, SvgRect, SvgText } from '@drizztdourden08/tessera/primitives';
import { placeExtras } from '../behavior/place-extras';
import { EXTRA_HALF_HEIGHT, EXTRA_ROW } from '../PadDrawing.constants';
import type { PadExtrasProps } from '../PadDrawing.type';

const PadExtras = ({ extras }: PadExtrasProps) => (
  <>
    {placeExtras(extras).map(({ id, label, pressed, x, y, width }) => (
      <SvgGroup key={id} data-lit={pressed ? '' : undefined}>
        <SvgRect
          className="pad-drawing__extra"
          x={x}
          y={y - EXTRA_HALF_HEIGHT}
          width={width}
          height={EXTRA_ROW.height}
          rx={EXTRA_HALF_HEIGHT}
        />
        <SvgText className="pad-drawing__extra-name" x={x + width / 2} y={y} textAnchor="middle" dominantBaseline="central">
          {label}
        </SvgText>
      </SvgGroup>
    ))}
  </>
);

export { PadExtras };
