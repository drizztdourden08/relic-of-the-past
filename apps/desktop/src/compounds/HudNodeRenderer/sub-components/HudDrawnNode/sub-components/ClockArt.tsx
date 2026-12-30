/* @layer renderer-hud @kind component */
import { HudClock } from '../../../../HudClock';
import type { PartProps } from '../HudDrawnNode.type';
import { clockPaints } from '../behavior/clock-paints';
import { ArtBox } from './ArtBox';
import { SKY_CELL } from './ClockArt.constants';

const ClockArt = ({ spec, placed, surface }: PartProps<'clock'>) => {
  const { content: { hourNow }, scale } = surface;
  if (!hourNow) return null;
  const { rect } = placed;

  return (
    <ArtBox placed={placed} surface={surface}>
      <HudClock
        look={spec.look} paints={clockPaints(spec)} hourNow={hourNow} width={rect.w * scale} height={rect.h * scale}
        cell={SKY_CELL * placed.scale * scale}
      />
    </ArtBox>
  );
};

export { ClockArt };
