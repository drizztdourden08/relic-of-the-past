/* @layer bridge-wasm @kind logic */
import type { SimDoor } from '../simulation/types/interactable.type';

const isLockedDoor = ({ opened, kind }: SimDoor): boolean => !opened && kind !== 'normal';

export { isLockedDoor };
