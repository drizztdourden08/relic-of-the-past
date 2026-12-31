/* @layer bridge-wasm @kind data */
import { FIELD_STEP_MS } from '../../shadow-casting/gl-passes';

const RIPPLE_SIZE = { cols: 512, rows: 256, cellPx: 2, margin: 24 } as const;
const LONGEST_SLICE_MS = 1.5 * FIELD_STEP_MS;

export { LONGEST_SLICE_MS, RIPPLE_SIZE };
