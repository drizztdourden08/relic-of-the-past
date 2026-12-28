/* @layer shared-hud @kind logic */
import { pageEntries } from './page-entries';
import { refineEntries } from './refine-entries';
import { versionEntries } from './version-entries';
import type { HudList } from '../../types/hud-interact';
import type { HudMenuEntry } from '../menu-data.type';
import type { MenuGround } from '../moment.type';

const sourceOf = (list: HudList, ground: MenuGround, level: number): readonly HudMenuEntry[] => {
  if (list.from === 'pages') return pageEntries(ground, list.level ?? level);
  if (list.from === 'versions') return versionEntries(ground.opened?.on?.entry, ground.data);
  return ground.data.lists[list.from] ?? [];
};

const groundEntries = (list: HudList, ground: MenuGround, level: number): HudMenuEntry[] => (
  refineEntries(list, sourceOf(list, ground, level), ground)
);

export { groundEntries };
