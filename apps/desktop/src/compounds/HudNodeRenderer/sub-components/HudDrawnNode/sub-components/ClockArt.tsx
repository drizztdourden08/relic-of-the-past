/* @layer renderer-hud @kind component */
import { HudBox } from '../../../../../primitives/HudBox';
import { HudClock } from '../../../../HudClock';
import { cornerCss } from '../../../behavior/corner-css';
import { radiusCss } from '../../../behavior/radius-css';
import type { PartProps } from '../HudDrawnNode.type';
import { borderInset } from '../behavior/border-inset';
import { clockPaints } from '../behavior/clock-paints';
import { SKY_CELL } from './ClockArt.constants';

const ClockArt = ({ spec, placed, surface }: PartProps<'clock'>) => {
  const { content: { hourNow }, dataScope, scale } = surface;
  if (!hourNow) return null;
  const { rect, node: { style } } = placed;
  const unit = placed.scale * scale;

  return (
    <HudBox
      style={{
        position: 'absolute', inset: borderInset(style, dataScope, unit), overflow: 'hidden',
        ...radiusCss(style?.radius, dataScope, unit), ...cornerCss(style?.corner),
      }}
    >
      <HudClock
        look={spec.look} paints={clockPaints(spec)} hourNow={hourNow} width={rect.w * scale} height={rect.h * scale} cell={SKY_CELL * unit}
      />
    </HudBox>
  );
};

export { ClockArt };
