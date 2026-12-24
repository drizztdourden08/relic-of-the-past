/* @layer renderer-hud @kind component */
import { HEART_PATH, HEART_UNITS_PER_PIXEL } from '../HudHeart.constants';
import type { HeartLayersProps } from '../HudHeart.type';

const FlatHeartLayers = ({ clipId, colors, outline }: HeartLayersProps) => (
  <>
    <path
      d={HEART_PATH}
      fill={colors.empty}
      stroke={colors.rim}
      strokeWidth={(outline?.rimWidth ?? 0) * HEART_UNITS_PER_PIXEL}
      strokeLinejoin="round"
    />

    <g clipPath={`url(#${clipId})`}>
      <path d={HEART_PATH} fill={colors.fill} />
    </g>

    {outline && (
      <path
        d={HEART_PATH}
        fill="none"
        stroke={outline.color}
        strokeWidth={outline.width * HEART_UNITS_PER_PIXEL}
        strokeLinejoin="round"
      />
    )}
  </>
);

export { FlatHeartLayers };
