/* @layer renderer-components @kind component */
import { Svg, SvgRect } from '@drizztdourden08/tessera/primitives';
import { FLOOR_TILES, TILE_BOX, TILE_SIDE } from './FlyingTilePicture.constants';
import { centeredCells } from './behavior/centered-cells';
import { playStep } from './behavior/play-step';
import type { FlyingTilePictureProps } from './FlyingTilePicture.type';
import './FlyingTilePicture.css';

const FlyingTilePicture = (props: FlyingTilePictureProps) => {
  const { cells, className = '' } = props;
  const side = FLOOR_TILES * TILE_BOX;
  return (
    <Svg viewBox={`0 0 ${side} ${side}`} className={className ? `flying-tile-picture ${className}` : 'flying-tile-picture'} aria-hidden>
      <SvgRect className="flying-tile-picture__floor" width={side} height={side} />
      {centeredCells(cells).map(({ x, y }, index) => (
        <SvgRect
          key={`${x}-${y}`}
          className="flying-tile-picture__tile"
          x={x * TILE_BOX}
          y={y * TILE_BOX}
          width={TILE_SIDE}
          height={TILE_SIDE}
          data-step={playStep(index, cells.length)}
        />
      ))}
    </Svg>
  );
};

export { FlyingTilePicture };
