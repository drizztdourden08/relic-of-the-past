/* @layer renderer-app @kind constants */
import type { Point } from '@rotp/game-core';
import { CONTACT_PX } from './drop-contact.constants';
import { placeSteps } from './place-steps';

const OFFSETS: readonly Point[] = placeSteps(CONTACT_PX.up, CONTACT_PX.down)
  .flatMap((y) => placeSteps(CONTACT_PX.left, CONTACT_PX.right).map((x) => ({ x, y })));

export { OFFSETS };
