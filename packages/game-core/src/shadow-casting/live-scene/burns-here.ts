/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import type { RoomState } from './live-scene.type';

const burnsHere = ({ scene, fires, burnt }: RoomState): boolean => {
  const lamps = scene?.lamps ?? [], isOut = lightSwitches.realFire && burnt !== null && fires.length === 0;
  return lamps.length === 0 || lamps.some(({ isFire }) => !isOut || !isFire);
};

export { burnsHere };
