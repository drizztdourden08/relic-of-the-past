/* @layer renderer-components @kind logic */
import { PARTS_SLOT } from './layout-roots.constants';

const partNameOfKey = (key: string): string | null => {
  const [slot, name] = key.split('.');
  return slot === PARTS_SLOT && name ? name : null;
};

export { partNameOfKey };
