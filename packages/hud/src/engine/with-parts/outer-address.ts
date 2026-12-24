/* @layer shared-hud @kind logic */
import { renameAddress } from './rename-address';
import { ENTRY_MARK, INNER_ID_MARK } from './with-parts.constants';

const outerAddress = (address: string, rootId: string, useId: string): string => {
  const [whole = ''] = address.split(ENTRY_MARK);
  if (whole !== rootId) return `${useId}${INNER_ID_MARK}${address}`;
  return String(renameAddress(address, new Map([[rootId, useId]])));
};

export { outerAddress };
