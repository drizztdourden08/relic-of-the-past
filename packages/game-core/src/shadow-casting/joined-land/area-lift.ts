/* @layer bridge-wasm @kind logic */
import { groundLevelsOf } from '@rotp/game-data';

const areaLift = (area: number): number => groundLevelsOf(area)?.base ?? 0;

export { areaLift };
