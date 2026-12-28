/* @layer renderer-app @kind logic */
import { tilePixel, worldTile } from '@rotp/navigation';
import type { WalkGround } from '@rotp/navigation';
import { besideDrop } from './beside-drop';
import type { DropSpot } from './collect-drops.type';
import { dropAim } from './drop-aim';
import { AROUND } from './drop-spot.constants';
import type { GroundDrop } from './live-drops.type';
import { pixelGap } from './pixel-gap';
import { floorIndex } from './walk/floor-index';

const dropSpot = ({ origin, span, routes }: WalkGround, drop: GroundDrop): DropSpot | null => {
  const centre = worldTile(origin, drop.standAt, span);
  const aim = dropAim(drop);
  const [nearest] = AROUND
    .flatMap((down) => AROUND.map((right) => ({ row: centre.row + down, col: centre.col + right })))
    .flatMap(({ row, col }) => routes.nodeAt(row, col, floorIndex(drop.floor)) ?? [])
    .map((node) => ({ node, position: tilePixel(origin, node) }))
    .filter(({ node, position }) => besideDrop(drop, position) && !routes.pathTo(node).some(({ kind }) => kind !== 'step'))
    .sort((one, other) => pixelGap(one.position, aim) - pixelGap(other.position, aim));
  return nearest ? { position: nearest.position, steps: routes.costOf(nearest.node) } : null;
};

export { dropSpot };
