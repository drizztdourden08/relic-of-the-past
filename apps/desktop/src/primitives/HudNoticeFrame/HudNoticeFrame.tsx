/* @layer renderer-hud @kind component */
import { HudBox } from '../HudBox';
import { timingCss } from './behavior/timing-css';
import type { HudNoticeFrameProps } from './HudNoticeFrame.type';
import './HudNoticeFrame.css';

const HudNoticeFrame = ({ width, height, scale, timing, children }: HudNoticeFrameProps) => (
  <HudBox className="hud-notice" style={{ width, height, ...timingCss(timing, scale) }}>{children}</HudBox>
);

export { HudNoticeFrame };
