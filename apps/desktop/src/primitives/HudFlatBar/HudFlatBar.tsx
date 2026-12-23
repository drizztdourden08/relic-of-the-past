/* @layer renderer-hud @kind component */
import { FLAT_BAR_FILL_MS } from './HudFlatBar.constants';
import type { HudFlatBarProps } from './HudFlatBar.type';

const HudFlatBar = (props: HudFlatBarProps) => {
  const { width, height, fraction, colors, outline, scale } = props;

  const filled = Math.min(Math.max(fraction, 0), 1);
  const line = outline?.width ?? 0;
  const innerW = Math.max(0, width - line * 4);
  const innerH = Math.max(0, height - line * 4);
  const track = { x: line / 2, y: line / 2, width: width - line, height: height - line, rx: (height - line) / 2 };

  return (
    <svg
      width={width * scale}
      height={height * scale}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: 'block', overflow: 'visible' }}
      aria-hidden
    >
      {outline && outline.rimWidth > 0 && (
        <rect {...track} fill="none" stroke={colors.rim} strokeWidth={outline.rimWidth} />
      )}
      <rect {...track} fill={colors.empty} stroke={outline?.color} strokeWidth={line} />
      <rect
        x={line * 2}
        y={line * 2}
        width={innerW * filled}
        height={innerH}
        rx={Math.min(innerH, innerW * filled) / 2}
        fill={colors.fill}
        style={{ transition: `width ${FLAT_BAR_FILL_MS}ms ease-out` }}
      />
    </svg>
  );
};

export { HudFlatBar };
