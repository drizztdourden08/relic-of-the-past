/* @layer bridge-wasm @kind logic */
import { areLandsReady } from '../place-tiles';
import { areasIn } from './areas-in';
import type { PlacesParts } from './create-places.type';
import { WHOLE_VIEW } from './places.constants';
import type { PictureNow, Rect } from './places.type';

const shownPart = ({ rect: { x, y, width, height }, shown }: PictureNow): Rect => {
  const across = (width * shown) / WHOLE_VIEW, down = (height * shown) / WHOLE_VIEW;
  return { x: x + (width - across) / 2, y: y + (height - down) / 2, width: across, height: down };
};

const prepareFlight = ({ core, pictures, flight }: PlacesParts, picture: PictureNow): boolean => {
  pictures.want(flight.ahead(picture), flight.lands().filter((place) => place !== picture.place));
  const isAtWork = pictures.step(picture.story);
  if (picture.flightAt === 0 && areasIn(shownPart(picture), picture.place).every((place) => pictures.of(place)) && areLandsReady()) core.call('WasmFluidLandDrawn');
  if (picture.flightAt > 0 && areLandsReady()) core.call('WasmFluidGoalDrawn');
  return isAtWork;
};

export { prepareFlight };
