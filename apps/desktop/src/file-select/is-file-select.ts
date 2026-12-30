/* @layer renderer-hud @kind logic */
import { MODULES } from './is-file-select.constants';

const isFileSelect = (module: number): boolean => MODULES.has(module);

export { isFileSelect };
