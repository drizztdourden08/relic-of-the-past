/* @layer bridge-wasm @kind logic */
import type { DevCore, TeleportOutcome, TeleportRequest } from './dev-tools.type';
import { goToScreen } from './go-to-screen';
import { undoRefusal } from './undo-refusal';

const teleportTo = (core: DevCore, request: TeleportRequest): TeleportOutcome =>
  undoRefusal(core, () => goToScreen(core, request), request.waitFrames);

export { teleportTo };
