/* @layer bridge-wasm @kind logic */
import type { SimDoor } from '../../simulation/types/interactable.type';

const doorKey = ({ direction, tiles, cellLock }: SimDoor): string =>
  `${cellLock ? 'cell' : direction}:${tiles[0]?.row ?? 0}:${tiles[0]?.col ?? 0}`;

export { doorKey };
