/* @layer bridge-wasm @kind logic */
import type { CopyPart } from './copy-part.type';

const copyPart = ({ from, fromRect, to, toAt, toRect, part, unit }: CopyPart): void => {
  const length = part.width * unit;
  for (let row = part.y; row < part.y + part.height; row += 1) {
    const at = ((row - fromRect.y) * fromRect.width + part.x - fromRect.x) * unit;
    to.set(from.subarray(at, at + length), toAt + ((row - toRect.y) * toRect.width + part.x - toRect.x) * unit);
  }
};

export { copyPart };
