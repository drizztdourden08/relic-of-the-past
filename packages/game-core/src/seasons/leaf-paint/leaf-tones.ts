/* @layer bridge-wasm @kind logic */
import { BYTE, HEX, TONES } from './leaf-paint.constants';

const partsOf = (color: string): number[] => [0, 2, 4].map((at) => parseInt(color.slice(at, at + 2), HEX) / BYTE);

const leafTones = (): Float32Array => Float32Array.from(TONES.flat().flatMap(partsOf));

export { leafTones };
