/* @layer bridge-wasm @kind data */
import { waterGroundPass } from '../../hd-water/water-renderer';
import type { GroundPass, MakePass } from './doors.type';

const GROUND_PASSES: readonly MakePass<GroundPass>[] = [waterGroundPass];

export { GROUND_PASSES };
