/* @layer renderer-components @kind component */
import { SvgCircle, SvgGroup, SvgText } from '@drizztdourden08/tessera/primitives';
import { stickTravel } from '../behavior/stick-travel';
import { CAP_RATIO, C_STICK, STICK_MARKS, WELL_GAP } from '../PadDrawing.constants';
import type { PadPartProps } from '../PadDrawing.type';

const PadStick = ({ part, spot, state, look }: PadPartProps) => {
  const { x, y, r } = spot;
  const cap = r * CAP_RATIO;
  const { dx, dy } = stickTravel(state, r - cap - r * WELL_GAP);
  const mark = look === 'gamecube' && part.anchor === 'stick.right' ? C_STICK : STICK_MARKS[part.anchor];

  return (
    <SvgGroup>
      <SvgCircle className="pad-drawing__well" cx={x} cy={y} r={r} />
      <SvgGroup data-lit={state?.pressed ? '' : undefined} transform={`translate(${x + dx} ${y + dy})`}>
        <SvgCircle className="pad-drawing__cap" r={cap} />
        <SvgText className="pad-drawing__mark" fontSize={cap} textAnchor="middle" dominantBaseline="central">
          {mark ?? ''}
        </SvgText>
      </SvgGroup>
    </SvgGroup>
  );
};

export { PadStick };
