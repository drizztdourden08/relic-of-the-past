/* @layer renderer-hud @kind constants */
import { doorDrawings } from './door-drawings';
import type { DrawDoor, MapDoorwayKind } from '../HudMap.type';

const DOORS: Readonly<Record<MapDoorwayKind, DrawDoor>> = {
  open: doorDrawings.passage(({ door }) => door),
  entry: doorDrawings.passage(({ hero }) => hero),
  'small-key': doorDrawings.locked('small-key', ({ key }) => key),
  'big-key': doorDrawings.locked('big-key', ({ bigKey }) => bigKey),
  shutter: doorDrawings.slats,
  broken: doorDrawings.broken,
  stairs: doorDrawings.steps,
};

export { DOORS };
