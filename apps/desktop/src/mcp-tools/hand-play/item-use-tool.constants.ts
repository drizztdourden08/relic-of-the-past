/* @layer renderer-app @kind constants */
import { ITEM_SLOTS } from './ground-items.constants';

const ITEM_NAMES = Object.keys(ITEM_SLOTS);
const SELECTED_ONLY = 'the item is selected and the menu is closed, but the time of one call was over before Y: call again with the '
  + 'same arguments, and it presses Y at once';

export { ITEM_NAMES, SELECTED_ONLY };
