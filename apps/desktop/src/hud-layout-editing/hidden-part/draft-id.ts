/* @layer renderer-components @kind logic */
import { INNER_MARK } from '../menu-preview';
import { baseId } from '../node-marks/base-id';

const draftId = (placedId: string): string => baseId(placedId).split(INNER_MARK, 1)[0] ?? placedId;

export { draftId };
