/* @layer packages @kind logic */
import { MOD_PACK_MARK } from './mod-content.constants';

const isModPack = (packId: string): boolean => packId.startsWith(MOD_PACK_MARK);

export { isModPack };
