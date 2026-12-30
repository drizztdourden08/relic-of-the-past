/* @layer bridge-wasm @kind logic */
import type { FrameLight } from './frame-light.type';
import { OWN_LAMP_SHARE, PLAIN_LIGHT_SHARE } from './renderer.constants';

const colorOnCast = ({ carrier, isPlain, color }: FrameLight, cast: number): FrameLight['color'] => {
  if (!isPlain) return color;
  const plain = Math.max(...color) * (carrier === cast ? OWN_LAMP_SHARE : PLAIN_LIGHT_SHARE);
  return [plain, plain, plain];
};

export { colorOnCast };
