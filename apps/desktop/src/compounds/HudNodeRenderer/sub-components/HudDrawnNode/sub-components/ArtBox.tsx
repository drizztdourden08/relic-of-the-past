/* @layer renderer-hud @kind component */
import { HudBox } from '../../../../../primitives/HudBox';
import { cornerCss } from '../../../behavior/corner-css';
import { radiusCss } from '../../../behavior/radius-css';
import type { ArtBoxProps } from '../HudDrawnNode.type';
import { borderInset } from '../behavior/border-inset';

const ArtBox = ({ placed, surface, children }: ArtBoxProps) => {
  const { dataScope, scale } = surface;
  const { style } = placed.node;
  const unit = placed.scale * scale;

  return (
    <HudBox
      style={{
        position: 'absolute', inset: borderInset(style, dataScope, unit), overflow: 'hidden',
        ...radiusCss(style?.radius, dataScope, unit), ...cornerCss(style?.corner),
      }}
    >
      {children}
    </HudBox>
  );
};

export { ArtBox };
