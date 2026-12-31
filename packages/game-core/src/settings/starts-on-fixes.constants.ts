/* @layer bridge-wasm @kind constants */
import type { GameSettings } from '@rotp/features';

const STARTS_ON_FIXES: NonNullable<GameSettings['bugFixToggles']> = { skipDungeonUpdateAfterModuleExit: true, environmentSprites: true };

export { STARTS_ON_FIXES };
