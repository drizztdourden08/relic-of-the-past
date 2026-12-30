/* @layer renderer-hud @kind logic */
import { MODULE } from './file-select.constants';

const MODULES: ReadonlySet<number> = new Set(Object.values(MODULE));

const isFileSelect = (module: number): boolean => MODULES.has(module);

export { isFileSelect };
