/* @layer shared-hud @kind logic */
import { hudControlScope } from '../../data/variables';
import { groundEntries } from '../entries/ground-entries';
import { ADDRESS_MARK } from './moment.constants';
import { focusableNodes } from './focusable-nodes';
import type { HudList } from '../../types/hud-interact';
import type { LocatedNode, MenuGround } from '../moment.type';
import type { FocusPlace, Repeater } from './focusable-nodes.type';
import type { LeveledRoot } from './locate.type';

const rootsOf = ({ menu, chain, panel }: MenuGround): LeveledRoot[] => (panel ? [{ root: panel.root, level: 0 }] : [
  { root: menu.shell, level: 0 },
  ...chain.flatMap(({ root }, depth) => (root ? [{ root, level: depth + 1 }] : [])),
]);

const listOf = (repeater: Repeater | undefined): HudList | undefined => (
  repeater?.type === 'repeat' ? repeater.list : undefined
);

const countNumbers = (
  [nearest]: readonly Repeater[], [key]: readonly string[], { numbers }: MenuGround,
): Record<string, number> => {
  if (nearest?.type === 'controls') return hudControlScope(numbers, Number(key));
  return nearest && !nearest.list ? { index: Number(key) } : {};
};

const foundIn = (
  { node, repeats }: FocusPlace, keys: readonly string[], level: number, ground: MenuGround,
): Omit<LocatedNode, 'address'> => {
  const at = repeats.findIndex((repeater) => listOf(repeater) !== undefined);
  const list = listOf(repeats[at]);
  const entry = list ? groundEntries(list, ground, level).find((one) => one.id === keys[at]) : undefined;
  const numbers = { ...entry?.numbers, ...countNumbers(repeats, keys, ground) };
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
