/* @layer bridge-wasm @kind logic */
import { areLandsReady, landingNow } from '../place-tiles';
import type { TrueCore } from './places.type';

const tellLanding = ({ call }: TrueCore): void => {
  const area = call('WasmFluidLandingWaits'), isFirst = landingNow.area !== area;
  landingNow.area = area;
  if (area >= 0 && !isFirst && areLandsReady([area])) call('WasmFluidLandingDrawn');
};

export { tellLanding };
