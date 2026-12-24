/* @layer renderer-hud @kind component */
import { useId } from 'react';
import { MAX_RADIUS_SHARE } from '../HudMeter.constants';
import type { MeterBarProps } from '../HudMeter.type';
import { bandRows } from '../behavior/band-rows';
import { MeterSheen } from './MeterSheen';

const MeterBar = (props: MeterBarProps) => {
  const { width, height, frame, radius, frameColor, fillColor, sheenColor, sheenOpacity, bands } = props;
  const clipId = `meter-bar-${useId().replace(/:/g, '')}`;
  const outerRadius = Math.min(radius, width * MAX_RADIUS_SHARE);
  const innerW = width - frame * 2;
  const innerH = height - frame * 2;
  const rows = bandRows(frame, innerH, Math.max(1, Math.floor(bands)), frame);

  return (
    <>
      <defs>
        <clipPath id={clipId}>
          <rect x={frame} y={frame} width={innerW} height={innerH} rx={Math.max(0, outerRadius - frame)} />
        </clipPath>
      </defs>

      <rect
        x={frame / 2}
        y={frame / 2}
        width={width - frame}
        height={height - frame}
        rx={outerRadius}
        fill={fillColor}
        stroke={frameColor}
        strokeWidth={frame}
      />

      <g clipPath={`url(#${clipId})`}>
        <MeterSheen
          rows={rows}
          frame={frame}
          innerW={innerW}
          frameColor={frameColor}
          sheenColor={sheenColor}
          sheenOpacity={sheenOpacity}
        />
      </g>
    </>
  );
};

export { MeterBar };
