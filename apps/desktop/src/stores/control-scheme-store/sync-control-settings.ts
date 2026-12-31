/* @layer renderer-stores @kind logic */
import type { GameSettings } from '@rotp/features';
import { controlSchemeOf } from '@rotp/features';
import { setTakeover } from '@rotp/game-core';
import { setControlScheme, setOneItem, setSchemeAssignments } from '@rotp/input-mapping';
import { useSpriteAvailabilityStore } from '../sprite-availability-store';
import { useControlSchemeStore } from './useControlSchemeStore';
import { effectiveAssignments } from './effective-assignments';
import { enhancedPauseDrawn } from './enhanced-pause-drawn';

const syncControlSettings = (settings: GameSettings): void => {
  const { available } = useSpriteAvailabilityStore.getState();
  const scheme = available ? controlSchemeOf(settings) : 'classic';
  const assignments = effectiveAssignments(settings);
  useControlSchemeStore.getState()._sync({ scheme, assignments });
  setOneItem(settings.inRace);
  setControlScheme(scheme, settings.mapOnSelect === true);
  setSchemeAssignments({ assignments });
  setTakeover(!settings.vanillaSafe && enhancedPauseDrawn(settings));
};

export { syncControlSettings };
