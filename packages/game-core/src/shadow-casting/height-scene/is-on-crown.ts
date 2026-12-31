/* @layer bridge-wasm @kind logic */
import type { PartPlace } from './height-scene.type';

const isOnCrown = ({ part: { crown }, x, y }: PartPlace, across: number, down: number): boolean =>
  crown !== undefined && across - x >= crown.x && across - x < crown.x + crown.width && down - y >= crown.y && down - y < crown.y + crown.height;

export { isOnCrown };
