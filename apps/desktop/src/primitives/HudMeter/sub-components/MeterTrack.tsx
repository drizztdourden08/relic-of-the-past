/* @layer renderer-hud @kind component */
import type { MeterTrackProps } from '../HudMeter.type';

const MeterTrack = ({ width, height, frame, radius, trackColor, frameColor }: MeterTrackProps) => (
  <rect
    x={frame / 2}
    y={frame / 2}
    width={width - frame}
    height={height - frame}
    rx={radius}
    fill={trackColor}
    stroke={frameColor}
    strokeWidth={frame}
  />
);

export { MeterTrack };
