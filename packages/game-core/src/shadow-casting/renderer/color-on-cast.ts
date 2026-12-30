/* @layer bridge-wasm @kind logic */
import type { FrameLight } from './frame-light.type';
import { LINK_LIGHT_ID, OWN_LAMP_SHARE } from './renderer.constants';

const colorOnCast = ({ id, carrier, color }: FrameLight, cast: number): FrameLight['color'] => {
  if (carrier !== cast || id === LINK_LIGHT_ID) return color;
  const plain = Math.max(...color) * OWN_LAMP_SHARE;
  return [plain, plain, plain];
};

export { colorOnCast };
