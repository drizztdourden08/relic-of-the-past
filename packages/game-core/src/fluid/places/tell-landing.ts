/* @layer bridge-wasm @kind logic */
import { areLandsReady, landingNow } from '../place-tiles';
import { MOST_JOINED_FRAMES } from './places.constants';
import type { PictureNow, TrueCore } from './places.type';

const tellLanding = ({ call }: TrueCore, { place, frame }: Pick<PictureNow, 'frame' | 'place'>): void => {
  const area = call('WasmFluidLandingWaits'), isFirst = landingNow.area !== area;
  landingNow.area = area;
  if (area >= 0) Object.assign(landingNow, { since: frame, joins: true });
  else if (place >= 0 || frame - landingNow.since > MOST_JOINED_FRAMES) landingNow.joins = false;
  if (area >= 0 && !isFirst && areLandsReady([area])) call('WasmFluidLandingDrawn');
};

export { tellLanding };
