/* @layer shared-hud @kind logic */
import { groundEntries } from '../entries';
import type { HudQuickMenu } from '../../types/hud-menu';
import type { MenuGround } from '../moment.type';
import type { QuickEntry } from './quick.type';

const isSame = (one: QuickEntry, other: QuickEntry): boolean => (
  one.list === other.list && one.entry.id === other.entry.id
);

const quickEntries = ({ list }: HudQuickMenu, ground: MenuGround): QuickEntry[] => {
  const all = (Array.isArray(list) ? list : [list]).flatMap((one) => (
    groundEntries(one, ground, 0).map((entry) => ({ list: one.from, entry }))
  ));
  return all.filter((one, at) => all.findIndex((other) => isSame(one, other)) === at);
};

export { quickEntries };
