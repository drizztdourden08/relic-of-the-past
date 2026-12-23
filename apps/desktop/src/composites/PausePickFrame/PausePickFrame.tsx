/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { PAUSE_FOCUS_COLOR } from '../PauseText';
import { PICK_FRAME_BORDER } from './PausePickFrame.constants';
import type { PausePickFrameProps } from './PausePickFrame.type';

const PausePickFrame = ({ size, scale }: PausePickFrameProps) => (
  <HudBox
    className="pause-pick-frame"
    style={{
      width: size * scale,
      height: size * scale,
      boxSizing: 'border-box',
      border: `${PICK_FRAME_BORDER * scale}px dashed ${PAUSE_FOCUS_COLOR}`,
      pointerEvents: 'none',
    }}
  />
);

export { PausePickFrame };
