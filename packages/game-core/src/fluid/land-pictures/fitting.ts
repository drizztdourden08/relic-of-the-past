/* @layer bridge-wasm @kind logic */
import { screensOf } from './screens-of';

const fitting = (areas: readonly number[], screens: number): readonly number[] => areas.filter((_, at) => screensOf(areas.slice(0, at + 1)) <= screens);

export { fitting };
