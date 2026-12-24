/* @layer shared-storage @kind logic */
import { PACK_KEY_RE } from '@rotp/hub-contracts';

const isHudPackId = (id: string): boolean => PACK_KEY_RE.test(id);

export { isHudPackId };
