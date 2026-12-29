/* @layer renderer-hud @kind logic */
import { TYPEFACE_LETTERS } from '../TypefaceRow.constants';

const typefaceEntry = (entry: string | undefined): string => (entry === undefined ? '' : TYPEFACE_LETTERS[entry] ?? entry);

export { typefaceEntry };
