/* @layer renderer-components @kind component */
import { DpadCross } from '@drizztdourden08/brock-input/renderer';
import { IDLE_CROSS } from '../PadDrawing.constants';
import type { PadPartProps } from '../PadDrawing.type';

const PadCross = ({ spot, state }: PadPartProps) => (
  <DpadCross cx={spot.x} cy={spot.y} size={spot.r * 2} state={state?.dpad ?? IDLE_CROSS} />
);

export { PadCross };
