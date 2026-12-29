/* @layer shared-hud @kind logic */
import { fillWords } from '../../engine/resolve-text';
import { ENTRY_NUMBERS, FOCUS_PREFIX, PICKED_PREFIX } from '../menu.constants';
import { openSort, sortNames } from '../sorting';
import { withPrefix } from '../with-prefix';
import { slotName } from './slot-name';
import type { HudWords } from '../../types/hud-interact';
import type { HudMenuEntry, HudMenuScope } from '../menu-data.type';
import type { LocatedNode, MenuGround } from '../moment.type';

const prefixed = (entry: HudMenuEntry | null | undefined, prefix: string): HudMenuScope => ({
  numbers: withPrefix({ ...ENTRY_NUMBERS, ...entry?.numbers }, `${prefix}_`),
  texts: withPrefix(entry?.texts ?? {}, `${prefix}.`),
});

const pickedEntry = ({ state: { picked }, data }: MenuGround): HudMenuEntry | undefined => (
  picked ? data.lists[picked.list]?.find(({ id }) => id === picked.entry) : undefined
);

const scopeAt = (ground: MenuGround, located: LocatedNode | null): HudMenuScope => {
  const { data, words, chain, numbers } = ground;
  const under = located?.entry;
  const focus = prefixed(under && { ...under, numbers: { ...under.numbers, focused: 1 } }, FOCUS_PREFIX);
  const picked = prefixed(pickedEntry(ground), PICKED_PREFIX);
  const all = { ...focus.numbers, ...picked.numbers, ...numbers, has_focus: located ? 1 : 0 };
  const texts = { ...data.texts, ...focus.texts, ...picked.texts };
  const said = (one: HudWords | undefined): string => (
    one === undefined ? '' : fillWords(one, { numbers: all, texts }, words)
  );
  return {
    numbers: all,
    texts: {
      ...texts,
      'page.title': said(chain.at(-1)?.title),
      'sort.name': said(openSort(ground, located)?.name),
      ...Object.fromEntries(sortNames(ground).map(([name, sort]) => [name, said(sort)])),
      'slot.name': slotName(data, located?.entry?.numbers.slot ?? 0),
    },
  };
};

export { scopeAt };
