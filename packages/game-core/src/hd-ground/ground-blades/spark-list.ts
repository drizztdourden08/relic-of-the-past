/* @layer bridge-wasm @kind logic */
import { SPARK_ROWS } from './ground-blades.constants';
import type { SparkDot } from './ground-blades.type';

const sparkList = (sparks: readonly SparkDot[]): Float32Array => {
  const list = new Float32Array(SPARK_ROWS * 4);
  sparks.slice(0, SPARK_ROWS).forEach(({ x, y, ink }, at) => list.set([x, y, ink, 1], at * 4));
  return list;
};

export { sparkList };
