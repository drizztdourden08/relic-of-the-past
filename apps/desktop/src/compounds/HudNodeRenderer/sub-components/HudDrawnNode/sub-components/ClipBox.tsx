/* @layer renderer-hud @kind component */
import type { ReactNode } from 'react';
import { HudBox } from '../../../../../primitives/HudBox';
import { cornerCss } from '../../../behavior/corner-css';
import { radiusCss } from '../../../behavior/radius-css';
import type { DrawClip } from '../../../behavior/drawn/drawn-node.type';
import type { DrawnSurface } from '../HudDrawnNode.type';

const ClipBox = ({ clip, surface, children }: { clip: DrawClip; surface: DrawnSurface; children: ReactNode }) => {
  const { scale, origin, dataScope } = surface;
  const { rect, unit, style } = clip;
  return (
    <HudBox
      style={{
        position: 'absolute', overflow: 'hidden', pointerEvents: 'none',
        left: (rect.x - origin.x) * scale, top: (rect.y - origin.y) * scale,
        width: rect.w * scale, height: rect.h * scale,
        ...radiusCss(style?.radius, dataScope, unit * scale), ...cornerCss(style?.corner),
      }}
    >
      {children}
    </HudBox>
  );
};

export { ClipBox };
