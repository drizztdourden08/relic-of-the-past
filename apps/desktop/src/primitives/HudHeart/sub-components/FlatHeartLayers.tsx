/* @layer renderer-hud @kind component */
import {
  FLAT_BACKING_WIDTH, FLAT_EMPTY_BODY, FLAT_EMPTY_BODY_OPACITY, FLAT_OUTLINE_WIDTH, HEART_FILL, HEART_OUTLINE,
  HEART_PATH,
} from '../HudHeart.constants';
import type { HeartLayersProps } from '../HudHeart.type';

const FlatHeartLayers = ({ clipId, outline }: HeartLayersProps) => (
  <>
    <path
      d={HEART_PATH}
      fill={FLAT_EMPTY_BODY}
      fillOpacity={FLAT_EMPTY_BODY_OPACITY}
      stroke={HEART_OUTLINE}
      strokeWidth={FLAT_BACKING_WIDTH}
      strokeLinejoin="round"
    />

    <g clipPath={`url(#${clipId})`}>
      <path d={HEART_PATH} fill={HEART_FILL} />
    </g>

    <path
      d={HEART_PATH}
      fill="none"
      stroke={outline}
      strokeWidth={FLAT_OUTLINE_WIDTH}
      strokeLinejoin="round"
    />
  </>
);

export { FlatHeartLayers };
