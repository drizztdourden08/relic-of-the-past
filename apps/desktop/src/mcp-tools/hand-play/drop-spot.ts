/* @layer renderer-app @kind logic */
import { tilePixel, worldTile } from '@rotp/navigation';
import type { StandField } from '@rotp/navigation';
import { besideDrop } from './beside-drop';
import type { DropSpot } from './collect-drops.type';
import { dropAim } from './drop-aim';
import { CONTACT_TILES } from './drop-contact.constants';
import type { LiveScreen } from './hand-play.type';
import type { GroundDrop } from './live-drops.type';
import { pixelGap } from './pixel-gap';

const AROUND = Array.from({ length: 2 * CONTACT_TILES + 1 }, (_unused, index) => index - CONTACT_TILES);

const dropSpot = ({ ground }: LiveScreen, field: StandField, drop: GroundDrop): DropSpot | null => {
  const { origin, span } = ground;
  const centre = worldTile(origin, drop.standAt, span);
  const aim = dropAim(drop);
  const [nearest] = AROUND
    .flatMap((down) => AROUND.map((right) => ({ row: centre.row + down, col: centre.col + right })))
    .map((tile) => ({ tile, position: tilePixel(origin, tile) }))
    .filter(({ tile, position }) => field.reaches(tile) && besideDrop(drop, position))
    .sort((one, other) => pixelGap(one.position, aim) - pixelGap(other.position, aim));
  return nearest ? { position: nearest.position, steps: field.pathTo(nearest.tile).length } : null;
};

export { dropSpot };
