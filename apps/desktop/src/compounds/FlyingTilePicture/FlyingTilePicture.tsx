/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Svg, SvgPath, SvgRect } from '@drizztdourden08/tessera/primitives';
import { hollowPath } from './behavior/hollow-path';
import type { FlyingTilePictureProps } from './FlyingTilePicture.type';
import './FlyingTilePicture.css';

const FlyingTilePicture = (props: FlyingTilePictureProps) => {
  const { rows, className = '' } = props;
  const path = useMemo(() => hollowPath(rows), [rows]);
  const width = (rows[0]?.length ?? 0) + 2;
  const height = rows.length + 2;
  return (
    <Svg viewBox={`-1 -1 ${width} ${height}`} className={className ? `flying-tile-picture ${className}` : 'flying-tile-picture'} aria-hidden>
      <SvgRect className="flying-tile-picture__floor" x={-1} y={-1} width={width} height={height} />
      <SvgPath className="flying-tile-picture__hollow" d={path} shapeRendering="crispEdges" />
    </Svg>
  );
};

export { FlyingTilePicture };
