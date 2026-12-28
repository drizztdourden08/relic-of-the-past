/* @layer renderer-hud @kind logic */
import { ELLIPSIS, ELLIPSIS_ENTRY } from '../TypefaceRow.constants';

const typefaceEntry = (entry: string | undefined): string => (entry === ELLIPSIS_ENTRY ? ELLIPSIS : entry ?? '');

export { typefaceEntry };
