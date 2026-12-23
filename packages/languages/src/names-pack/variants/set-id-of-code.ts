/* @layer shared-storage @kind logic */
import { VARIANT_MARK } from './variants.constants';

const setIdOfCode = (code: string): string => {
  const at = code.indexOf(VARIANT_MARK);
  return at < 0 ? code : code.slice(0, at);
};

export { setIdOfCode };
