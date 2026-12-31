/* @layer bridge-wasm @kind type */
import type { Neighbours } from './create-neighbours.type';
import type { PlacesParts } from './create-places.type';
import type { PictureNow } from './places.type';
import type { RoomSides } from './room-sides.type';

type BesideParts = Pick<PlacesParts, 'core' | 'pictures' | 'flags' | 'sleepers'> & { neighbours: Neighbours; sides: RoomSides };

type BesidePainter = (picture: PictureNow) => void;

export type { BesidePainter, BesideParts };
