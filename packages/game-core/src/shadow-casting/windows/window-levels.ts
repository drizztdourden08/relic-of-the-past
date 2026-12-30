/* @layer bridge-wasm @kind logic */
import { windowLevel } from './window-level';
import type { SceneWindows } from './windows.type';

const windowLevels = ({ lights }: SceneWindows, hour: number): number[] => [1, ...lights.map((light) => windowLevel(light, hour))];

export { windowLevels };
