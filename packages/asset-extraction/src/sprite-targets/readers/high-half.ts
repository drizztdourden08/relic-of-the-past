/* @layer shared-asset-extraction @kind logic */
import { HIGH_HALF_OFFSET } from '../sprite-cell.constants';

const highHalf = (pixels: Uint8Array): Uint8Array => pixels.map((pixel) => (pixel === 0 ? 0 : pixel + HIGH_HALF_OFFSET));

export { highHalf };
