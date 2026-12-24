/* @layer shared-hud @kind logic */
import { ENTRY_MARK, INNER_ID_MARK } from './with-parts.constants';

const addressHead = (address: string): string => {
  const [whole = ''] = address.split(ENTRY_MARK);
  const [head = ''] = whole.split(INNER_ID_MARK);
  return head;
};

export { addressHead };
