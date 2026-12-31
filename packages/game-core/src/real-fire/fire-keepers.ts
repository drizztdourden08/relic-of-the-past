/* @layer bridge-wasm @kind state */
import { createFireKeepers } from './create-fire-keepers';

const roomFireKeepers = createFireKeepers();
const areaFireKeepers = createFireKeepers();

export { areaFireKeepers, roomFireKeepers };
