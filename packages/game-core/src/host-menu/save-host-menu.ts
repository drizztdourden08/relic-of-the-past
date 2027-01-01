/* @layer bridge-wasm @kind logic */
import { wasmHostMenuSave } from '../bridge/host-menu';

const saveHostMenu = (): boolean => wasmHostMenuSave();

export { saveHostMenu };
