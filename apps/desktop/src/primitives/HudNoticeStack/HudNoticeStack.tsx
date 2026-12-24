/* @layer renderer-hud @kind component */
import { HudBox } from '../HudBox';
import { stackCss } from './behavior/stack-css';
import type { HudNoticeStackProps } from './HudNoticeStack.type';

const HudNoticeStack = ({ place, scale, children }: HudNoticeStackProps) => (
  <HudBox style={stackCss(place, scale)}>{children}</HudBox>
);

export { HudNoticeStack };
