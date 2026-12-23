/* @layer renderer-hud @kind component */
import { useId } from 'react';
import { HEART_FILL_MS, HEART_TILE, HEART_VIEW } from './HudHeart.constants';
import type { HudHeartProps } from './HudHeart.type';
import { outlineFor } from './behavior/outline-for';
import { tintFor } from './behavior/tint-for';
import { FlatHeartLayers } from './sub-components/FlatHeartLayers';
import { GlossyHeartLayers } from './sub-components/GlossyHeartLayers';

const HudHeart = (props: HudHeartProps) => {
  const { fill, mode, armor = 0, armorPercent = 0, scale, look = 'glossy' } = props;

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

      <Layers clipId={clipId} tint={tint} outline={outlineFor(armorPercent)} />
    </svg>
  );
};

export { HudHeart };
