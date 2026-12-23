/* @layer renderer-hud @kind component */
import {
  FLAT_EMPTY_BODY, FLAT_EMPTY_BODY_OPACITY, FLAT_EMPTY_LINE, FLAT_EMPTY_LINE_WIDTH, FLAT_EMPTY_UNDERLINE_WIDTH,
  FLAT_RIM_WIDTH, HEART_FILL, HEART_OUTLINE, HEART_PATH,
} from '../HudHeart.constants';
import type { HeartLayersProps } from '../HudHeart.type';

const FlatHeartLayers = ({ clipId, tint }: HeartLayersProps) => (
  <>
    <path
      d={HEART_PATH}
      fill={FLAT_EMPTY_BODY}
      fillOpacity={FLAT_EMPTY_BODY_OPACITY}
      stroke={HEART_OUTLINE}
      strokeWidth={FLAT_EMPTY_UNDERLINE_WIDTH}
      strokeLinejoin="round"
    />
    <path
      d={HEART_PATH}
      fill="none"
      stroke={FLAT_EMPTY_LINE}
      strokeWidth={FLAT_EMPTY_LINE_WIDTH}
      strokeLinejoin="round"
    />

    <g clipPath={`url(#${clipId})`}>
      <path
        d={HEART_PATH}
        fill={HEART_FILL}
        stroke={tint.shade}
        strokeWidth={FLAT_RIM_WIDTH}
        strokeLinejoin="round"
      />
    </g>
  </>
);

export { FlatHeartLayers };
