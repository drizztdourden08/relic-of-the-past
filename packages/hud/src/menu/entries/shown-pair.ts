/* @layer shared-hud @kind logic */
import { VERSION_SOURCES } from '../../data/versions';
import type { HudList } from '../../types/hud-interact';
import type { HudMenuEntry } from '../menu-data.type';

const shownPair = ({ apart }: HudList, { id, numbers }: HudMenuEntry): number => {
  const bothHaveCells = apart === true && VERSION_SOURCES[id]?.only !== undefined;
  return bothHaveCells ? 0 : numbers.has_pair ?? 0;
};

export { shownPair };
