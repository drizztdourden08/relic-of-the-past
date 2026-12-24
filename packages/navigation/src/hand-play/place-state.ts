/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import type { SimDoor } from '../simulation/types/interactable.type';
import type { ExitPlace } from './exit-place.type';
import { exitState } from './exit-state';
import type { HandExitState } from './hand-play.type';
import type { ExitPass } from './to-hand-exit.type';

const placeState = (
  crossing: ScreenCrossing, door: SimDoor | undefined, { stand, gate }: ExitPlace, pass: ExitPass,
): HandExitState => {
  if (gate === 'shut' && pass.isEventPending) return 'closed';
  if (gate === 'ready' && crossing.requirements.length === 0) return 'open';
  return exitState({
    crossing,
    door,
    usable: crossing.isIntraRoom === true || pass.usableIds.has(crossing.id),
    hasStand: stand !== null && gate !== 'shut',
  });
};

export { placeState };
