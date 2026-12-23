/* @layer renderer-hud @kind component */
import { useId } from 'react';
import { HEART_FILL_MS, HEART_TILE, HEART_VIEW, PLAIN_COLORS } from './HudHeart.constants';
import type { HudHeartProps } from './HudHeart.type';
import { tintFor } from './behavior/tint-for';
import { FlatHeartLayers } from './sub-components/FlatHeartLayers';
import { GlossyHeartLayers } from './sub-components/GlossyHeartLayers';

const HudHeart = (props: HudHeartProps) => {
  const { fill, mode, armor = 0, scale, look = 'glossy', colors = PLAIN_COLORS, outline } = props;

  const side = HEART_TILE * scale;
  const tint = tintFor(armor);
  const clipId = `heart-fill-${useId().replace(/:/g, '')}`;
  const cut = Math.min(Math.max(fill, 0), 1) * HEART_VIEW;
  const Layers = look === 'flat' ? FlatHeartLayers : GlossyHeartLayers;

  return (
    <svg
      width={side}
      height={side}
      viewBox={`0 0 ${HEART_VIEW} ${HEART_VIEW}`}
      style={{ display: 'block' }}
      aria-hidden
    >
      <defs>
        <clipPath id={clipId}>
          <rect
            x={0}
            y={0}
            width={cut}
            height={HEART_VIEW}
            style={mode === 'smooth' ? { transition: `width ${HEART_FILL_MS}ms ease-out` } : undefined}
          />
        </clipPath>
      </defs>

      <Layers clipId={clipId} tint={tint} colors={colors} outline={outline} />
    </svg>
  );
};

export { HudHeart };
