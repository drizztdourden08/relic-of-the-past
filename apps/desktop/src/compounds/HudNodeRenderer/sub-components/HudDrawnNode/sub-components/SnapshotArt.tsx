/* @layer renderer-hud @kind component */
import { resolveValue } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { HudImage } from '../../../../../primitives/HudImage';
import { cornerCss } from '../../../behavior/corner-css';
import { radiusCss } from '../../../behavior/radius-css';
import type { PartProps } from '../HudDrawnNode.type';
import { borderInset } from '../behavior/border-inset';

const SnapshotArt = ({ spec, placed, surface }: PartProps<'snapshot'>) => {
  const { menu, dataScope, scale } = surface;
  if (!menu?.snapshot) return null;
  const { style } = placed.node;
  const unit = placed.scale * scale;
  const light = 1 - Math.min(1, Math.max(0, resolveValue(spec.dim ?? 0, dataScope)));

  return (
    <HudBox
      style={{
        position: 'absolute', inset: borderInset(style, dataScope, unit), overflow: 'hidden',
        ...radiusCss(style?.radius, dataScope, unit), ...cornerCss(style?.corner),
      }}
    >
      <HudImage
        src={menu.snapshot} alt="" block pixelated
        style={{ width: '100%', height: '100%', objectFit: 'cover', filter: `brightness(${light})` }}
      />
    </HudBox>
  );
};

export { SnapshotArt };
