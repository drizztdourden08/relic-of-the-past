/* @layer bridge-wasm @kind constants */
import { HALO_PX } from '../sword-glow.constants';

const HALO_LINE = Array.from({ length: HALO_PX * 2 + 1 }, (_, at) => at - HALO_PX);
const HALO_STEPS = HALO_LINE.flatMap((down) => HALO_LINE.map((across) => [across, down, 1 - Math.hypot(across, down) / (HALO_PX + 0.5)] as const)).filter(([, , near]) => near > 0);

export { HALO_STEPS };
