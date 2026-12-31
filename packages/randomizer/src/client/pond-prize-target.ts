/* @layer bridge-wasm @kind logic */
import { riddleOfLocation } from '../world/gba';
import type { LocationKey } from '../world/location-key';
import type { ScriptedGrantSurface } from '../scripted-grant-overrides/scripted-grant-overrides.type';
import type { ScopeFlags } from './scope-lock';

const pondPrizeTargetOf = (location: LocationKey, flags: ScopeFlags): ScriptedGrantSurface | null => {
  const { pondPrizeLocations, wishPondRungs, minigameItems } = flags;
  const minigame = minigameItems?.get(location);
  if (minigame !== undefined) return { surface: 'minigame-item', ...minigame };
  const riddle = riddleOfLocation(location);
  if (riddle !== undefined) return { surface: 'riddle', riddle };
  const prize = pondPrizeLocations?.indexOf(location) ?? -1;
  if (prize >= 0) return { surface: 'pond', prize };
  const rung = wishPondRungs?.get(location);
  return rung === undefined ? null : { surface: 'wish-pond', ...rung };
};

export { pondPrizeTargetOf };
