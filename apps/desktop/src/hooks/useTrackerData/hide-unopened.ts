/* @layer renderer-lib @kind logic */
import type { CheckId, RunContext } from '@rotp/game-data';
import type { NamedPlacementView } from '../../game/randomizer-client';

const openedOnly = <V>(byCheck: ReadonlyMap<string, V>, opened: ReadonlySet<CheckId>): ReadonlyMap<string, V> =>
  new Map([...byCheck].filter(([id]) => opened.has(id as CheckId)));

const hideUnopened = (view: NamedPlacementView, opened: ReadonlySet<CheckId>): RunContext => ({
  kind: 'online',
  placedItems: openedOnly(view.itemByCheck, opened),
  foreignItems: openedOnly(view.foreignByCheck, opened),
  itemPictures: view.pictureByCheck,
  spheres: openedOnly(view.sphereByCheck, opened),
});

export { hideUnopened };
