/* @layer renderer-hud @kind constants */
import { broken, locked, passage, slats, steps } from './door-drawings';
import type { DrawDoor, MapDoorwayKind } from '../HudMap.type';

const DOORS: Readonly<Record<MapDoorwayKind, DrawDoor>> = {
  open: passage(({ door }) => door),
  entry: passage(({ hero }) => hero),
  'small-key': locked('small-key', ({ key }) => key),
  'big-key': locked('big-key', ({ bigKey }) => bigKey),
  shutter: slats,
  broken,
  stairs: steps,
};

export { DOORS };
