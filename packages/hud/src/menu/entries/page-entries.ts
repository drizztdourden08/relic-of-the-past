/* @layer shared-hud @kind logic */
import { fillWords } from '../../engine/resolve-text';
import { siblingsAt } from '../pages';
import type { HudMenuEntry } from '../menu-data.type';
import type { MenuGround } from '../moment.type';

const pageEntries = (ground: MenuGround, level: number): HudMenuEntry[] => {
  const { chain, numbers, data, words } = ground;
  return siblingsAt(ground, level).map(({ id, title, icon }) => ({
    id,
    numbers: { active: chain[level]?.id === id ? 1 : 0 },
    texts: { name: fillWords(title, { numbers, texts: data.texts }, words), picture: icon ?? '' },
  }));
};

export { pageEntries };
