/* @layer shared-hud @kind logic */
import { groundEntries } from '../entries/ground-entries';
import { ADDRESS_MARK } from './moment.constants';
import { focusableNodes } from './focusable-nodes';
import type { HudRepeatSpec } from '../../types/hud-node';
import type { LocatedNode, MenuGround } from '../moment.type';
import type { FocusPlace } from './focusable-nodes.type';
import type { LeveledRoot } from './locate.type';

const rootsOf = ({ menu, chain }: MenuGround): LeveledRoot[] => [
  { root: menu.shell, level: 0 },
  ...chain.flatMap(({ root }, depth) => (root ? [{ root, level: depth + 1 }] : [])),
];

const countNumbers = (repeats: readonly HudRepeatSpec[], keys: readonly string[]): Record<string, number> => (
  repeats[0] && !repeats[0].list ? { index: Number(keys[0]) } : {}
);

const foundIn = (
  { node, repeats }: FocusPlace, keys: readonly string[], level: number, ground: MenuGround,
): Omit<LocatedNode, 'address'> => {
  const at = repeats.findIndex(({ list }) => list !== undefined);
  const list = repeats[at]?.list;
  const entry = list ? groundEntries(list, ground, level).find((one) => one.id === keys[at]) : undefined;
  const numbers = { ...entry?.numbers, ...countNumbers(repeats, keys) };
  return { node, level, list: list?.from ?? null, entry: entry ?? null, numbers };
};

const locate = (address: string | null, ground: MenuGround): LocatedNode | null => {
  if (address === null) return null;
  const [id = '', ...keys] = address.split(ADDRESS_MARK);
  for (const { root, level } of rootsOf(ground)) {
    const place = focusableNodes(root).get(id);
    if (place) return { address, ...foundIn(place, keys, level, ground) };
  }
  return null;
};

export { locate };
