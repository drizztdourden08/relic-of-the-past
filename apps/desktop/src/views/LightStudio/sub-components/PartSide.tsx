/* @layer renderer-components @kind component */
import type { PointerEvent } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Svg } from '@drizztdourden08/tessera/primitives';
import { sideShape } from '../behavior/side-shape';
import type { PartSideProps } from './PartSide.type';
import { SIDE_MARGIN } from '../LightStudio.constants';

const PartSide = ({ part, onFront }: PartSideProps) => {
  const t = useT();
  const points = sideShape(part);
  const wide = Math.max(32, ...points.map(({ back }) => back)) + SIDE_MARGIN * 2;
  const tall = Math.max(32, ...points.map(({ up }) => up)) + SIDE_MARGIN * 2;
  const path = points.map(({ back, up }) => `${String(back + SIDE_MARGIN)},${String(tall - SIDE_MARGIN - up)}`).join(' ');

  const drag = (event: PointerEvent<SVGSVGElement>): void => {
    if (event.buttons !== 1) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const up = tall - SIDE_MARGIN - ((event.clientY - rect.top) / rect.height) * tall;
    onFront(Math.max(0, Math.min(part.height - 1, Math.round(up - part.lift))));
  };

  return (
    <Svg
      className="light-studio__side"
      viewBox={`0 0 ${String(wide)} ${String(tall)}`}
      role="img"
      aria-label={t('light-studio:part.side')}
      onPointerDown={drag}
      onPointerMove={drag}
    >
      <line x1={0} x2={wide} y1={tall - SIDE_MARGIN} y2={tall - SIDE_MARGIN} className="light-studio__side-ground" />
      <polygon points={path} className="light-studio__side-shape" />
    </Svg>
  );
};

export { PartSide };
