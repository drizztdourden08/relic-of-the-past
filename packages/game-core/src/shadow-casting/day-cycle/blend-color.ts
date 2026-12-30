/* @layer bridge-wasm @kind logic */
import { between } from './between';

const blendColor = (from: string, to: string, share: number): string => {
  const one = parseInt(from.slice(1), 16), other = parseInt(to.slice(1), 16);
  const mixed = [16, 8, 0].map((shift) => Math.round(between((one >> shift) & 255, (other >> shift) & 255, share)));
  return `#${mixed.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
};

export { blendColor };
