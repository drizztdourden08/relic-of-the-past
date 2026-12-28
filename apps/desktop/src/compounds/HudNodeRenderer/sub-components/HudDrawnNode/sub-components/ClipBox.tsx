/* @layer renderer-hud @kind component */
import { HudBox } from '../../../../../primitives/HudBox';
import { cornerCss } from '../../../behavior/corner-css';
import { radiusCss } from '../../../behavior/radius-css';
import type { ClipBoxProps } from '../HudDrawnNode.type';

const ClipBox = (props: ClipBoxProps) => {
  const { clip, surface, moveStyle, children } = props;
  const { scale, origin, dataScope } = surface;
  const { rect, unit, style } = clip;

  return (
    <HudBox
      style={{
        position: 'absolute', overflow: 'hidden', pointerEvents: 'none',
        left: (rect.x - origin.x) * scale, top: (rect.y - origin.y) * scale,
        width: rect.w * scale, height: rect.h * scale,
        ...radiusCss(style?.radius, dataScope, unit * scale), ...cornerCss(style?.corner), ...moveStyle,
      }}
    >
      {children}
    </HudBox>
  );
};

export { ClipBox };
