/* @layer renderer-hud @kind component */
import {
  FLAT_BAR_FILL_MS, FLAT_BAR_INSET, FLAT_BAR_LINE, FLAT_BAR_LINE_OPACITY, FLAT_BAR_LINE_WIDTH,
  FLAT_BAR_TRACK, FLAT_BAR_TRACK_OPACITY,
} from './HudFlatBar.constants';
import type { HudFlatBarProps } from './HudFlatBar.type';

const HudFlatBar = (props: HudFlatBarProps) => {
  const { width, height, fraction, fillColor, scale } = props;

  const filled = Math.min(Math.max(fraction, 0), 1);
  const half = FLAT_BAR_LINE_WIDTH / 2;
  const innerW = width - FLAT_BAR_INSET * 2;
  const innerH = height - FLAT_BAR_INSET * 2;

  return (
    <svg
      width={width * scale}
      height={height * scale}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: 'block' }}
      aria-hidden
    >
      <rect
        x={half}
        y={half}
        width={width - FLAT_BAR_LINE_WIDTH}
        height={height - FLAT_BAR_LINE_WIDTH}
        rx={(height - FLAT_BAR_LINE_WIDTH) / 2}
        fill={FLAT_BAR_TRACK}
        fillOpacity={FLAT_BAR_TRACK_OPACITY}
        stroke={FLAT_BAR_LINE}
        strokeWidth={FLAT_BAR_LINE_WIDTH}
        strokeOpacity={FLAT_BAR_LINE_OPACITY}
      />
      <rect
        x={FLAT_BAR_INSET}
        y={FLAT_BAR_INSET}
        width={innerW * filled}
        height={innerH}
        rx={Math.min(innerH, innerW * filled) / 2}
        fill={fillColor}
        style={{ transition: `width ${FLAT_BAR_FILL_MS}ms ease-out` }}
      />
    </svg>
  );
};

export { HudFlatBar };
