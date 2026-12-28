/* @layer renderer-components @kind logic */
import { partNameOfKey } from '../layout-roots';
import { MENU_PLACES } from './layout-refs.constants';
import { placeOf } from './place-of';

const takesMenuParts = (rootKey: string): boolean => Boolean(partNameOfKey(rootKey)) || MENU_PLACES.has(placeOf(rootKey));

export { takesMenuParts };
