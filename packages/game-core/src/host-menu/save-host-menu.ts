/* @layer bridge-wasm @kind logic */
import { wasmHostMenuSave } from '../bridge/host-menu';

const saveHostMenu = (): void => wasmHostMenuSave();

export { saveHostMenu };
