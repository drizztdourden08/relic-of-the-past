/* @layer renderer-stores @kind logic */
import type { GameSettings } from '@rotp/features';
import { schemeDefaultAssignments, withOneItem } from '@rotp/input-mapping';
import type { Assignments } from './control-scheme-store.type';
import { defaultItem } from './default-item';
import { usesDefaultButtons } from './uses-default-buttons';

const effectiveAssignments = (settings: GameSettings): Assignments => {
  const { assignments } = settings.modernScheme;
  if (!usesDefaultButtons(settings)) return settings.inRace ? withOneItem(assignments) : assignments;
  return schemeDefaultAssignments(defaultItem(settings));
};

export { effectiveAssignments };
