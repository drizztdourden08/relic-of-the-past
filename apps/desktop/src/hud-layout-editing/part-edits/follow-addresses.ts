/* @layer renderer-components @kind logic */
import { nodeIds } from '@rotp/hud';
import { SCREEN_KEY, editRoot, layoutRootsOf } from '../layout-roots';
import { addressInputsOf } from './address-inputs-of';
import { followDefaults } from './follow-defaults';
import { followPlayHud } from './follow-play-hud';
import { freeComputedUses } from './free-computed-uses';
import { movedAddresses } from './moved-addresses';
import { MENU_KEY } from './part-edits.constants';
import { renameAddresses } from './rename-addresses';
import type { HudLayout } from '@rotp/hud';
import type { Addresses, AddressInputs } from './part-edits.type';

const renamed = <T>(value: T, addresses: Addresses, inputs: AddressInputs): T => {
  const own = new Set(nodeIds(value));
  const names = new Map([...addresses].filter(([id]) => !own.has(id)));
  return names.size > 0 ? renameAddresses(value, names, inputs) : value;
};

const followAddresses = (before: HudLayout, after: HudLayout): HudLayout => {
  const moved = movedAddresses(before, after);
  const inputs = addressInputsOf(after.parts);
  const freed = freeComputedUses(after, moved, inputs);
  if (freed !== after) return followAddresses(before, freed);
  const followed = layoutRootsOf(after).reduce((layout, { key }) => editRoot(layout, key, (doc) => (
    { ...doc, screen: renamed(doc.screen, moved.get(key) ?? new Map<string, string>(), inputs) }
  )), followDefaults(followPlayHud(after, moved.get(SCREEN_KEY)), moved, inputs));
  const menuMoves = [...moved].filter(([key]) => key.startsWith(MENU_KEY));
  const inMenu = new Map(menuMoves.flatMap(([, addresses]) => [...addresses]));
  return inMenu.size > 0 ? { ...followed, menu: renamed(followed.menu, inMenu, inputs) } : followed;
};

export { followAddresses };
