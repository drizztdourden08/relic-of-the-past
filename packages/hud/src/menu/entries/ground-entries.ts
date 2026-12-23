/* @layer shared-hud @kind logic */
import { pageEntries } from './page-entries';
import { refineEntries } from './refine-entries';
import type { HudList } from '../../types/hud-interact';
import type { HudMenuEntry } from '../menu-data.type';
import type { MenuGround } from '../moment.type';

const groundEntries = (list: HudList, ground: MenuGround, level: number): HudMenuEntry[] => {
  const source = list.from === 'pages' ? pageEntries(ground, list.level ?? level) : ground.data.lists[list.from];
  return refineEntries(list, source ?? [], ground);
};

export { groundEntries };
