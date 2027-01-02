/* @layer bridge-wasm @kind logic */
import type { Flight } from '../flight';
import { fluidNow } from '../fluid-now';
import { COVER_BY, ROOM_PLACES, WHOLE_VIEW } from './places.constants';
import type { PictureNow, TrueCore } from './places.type';

const notePicture = (core: TrueCore, { place, rect, frame, parts, shown, flightAt, isCovered, isBusy, linkX, linkY }: PictureNow, flight: Flight): boolean => {
  const { none, plain, lit } = COVER_BY, host = fluidNow.hasLight ? lit : plain, shares = core.call('WasmFluidCoverShares', fluidNow.hasLitCover ? host : none, rect.width, rect.height);
  Object.assign(fluidNow, { parts, isCovered, lands: [], rooms: [], old: null, shares, isVeiled: shares !== 0 && place >= ROOM_PLACES, view: { rect, frame, link: [linkX, linkY] }, zoom: shown > 0 ? WHOLE_VIEW / shown : null });
  if (place >= 0 && shown === 0 && !isBusy) flight.end();
  return shown > 0 && flightAt === 0;
};

export { notePicture };
