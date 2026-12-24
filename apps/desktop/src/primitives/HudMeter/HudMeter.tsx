/* @layer renderer-hud @kind component */
import type { HudMeterProps } from './HudMeter.type';
import { MeterBar } from './sub-components/MeterBar';
import { MeterTrack } from './sub-components/MeterTrack';

const HudMeter = (props: HudMeterProps) => {
  const {
    width, height, fraction, frame, radius,
    frameColor, fillColor, sheenColor, sheenOpacity, bands = 1, trackColor, scale,
  } = props;

  const filled = Math.min(Math.max(fraction, 0), 1);
  const barW = filled <= 0 ? 0 : Math.max(frame * 2 + 1, width * filled);

  return (
    <svg
      width={width * scale}
      height={height * scale}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: 'block' }}
      aria-hidden
    >
      {trackColor !== undefined && (
        <MeterTrack width={width} height={height} frame={frame} radius={radius} trackColor={trackColor} frameColor={frameColor} />
      )}
      {barW > 0 && (
        <MeterBar
          width={barW}
          height={height}
          frame={frame}
          radius={radius}
          frameColor={frameColor}
          fillColor={fillColor}
          sheenColor={sheenColor}
          sheenOpacity={sheenOpacity}
          bands={bands}
        />
      )}
    </svg>
  );
};

export { HudMeter };
