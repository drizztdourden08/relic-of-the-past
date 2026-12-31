/* @layer bridge-wasm @kind logic */
import type { Flight } from '../flight';
import { fluidNow } from '../fluid-now';
import { WHOLE_VIEW } from './places.constants';
import type { PictureNow } from './places.type';

const notePicture = ({ place, rect, frame, parts, shown, flightAt, isCovered, isBusy, linkX, linkY }: PictureNow, flight: Flight): boolean => {
  Object.assign(fluidNow, { parts, isCovered, lands: [], rooms: [], old: null, view: { rect, frame, link: [linkX, linkY] }, zoom: shown > 0 ? WHOLE_VIEW / shown : null });
  if (place >= 0 && shown === 0 && !isBusy) flight.end();
  return shown > 0 && flightAt === 0;
};

export { notePicture };
