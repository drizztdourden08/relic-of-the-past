/* @layer renderer-hud @kind component */
import { HudBox } from '../../../../primitives/HudBox';
import { HudCountdown } from '../../../HudCountdown';
import { countdownInset } from '../../behavior/countdown-inset';
import { countdownVariantOf } from '../../behavior/countdown-variant-of';
import type { HudNodeCountdownProps } from './HudNodeCountdown.type';

const HudNodeCountdown = (props: HudNodeCountdownProps) => {
  const { spec, countdown, scale, spritesBase } = props;
  if (!countdown) return null;
  const variant = countdownVariantOf(spec.variant, countdown.variant);

  return (
    <HudBox style={{ marginLeft: countdownInset(variant, scale) }}>
      <HudCountdown
        variant={variant}
        total={countdown.total}
        remaining={countdown.remaining}
        fractionLeft={countdown.fractionLeft}
        scale={scale}
        spritesBase={spritesBase}
        bare={spec.bare}
      />
    </HudBox>
  );
};

export { HudNodeCountdown };
