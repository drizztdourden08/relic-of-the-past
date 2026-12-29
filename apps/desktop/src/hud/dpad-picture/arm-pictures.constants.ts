/* @layer renderer-lib @kind constants */
import type { ArmPicture } from './dpad-picture.type';

const READY_PICTURES = new Map<string, ArmPicture | null>();

const PROBE_SIZE = 160;
const SEEN_ALPHA = 24;
const MAX_KEPT = 40;

export { MAX_KEPT, PROBE_SIZE, READY_PICTURES, SEEN_ALPHA };
