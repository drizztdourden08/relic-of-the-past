/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from '../dev-tools/core-number-call';
import type { DevCore } from '../dev-tools/dev-tools.type';
import { FORM_LINK } from './path-view.constants';

const readPathAsLink = (core: DevCore): boolean => coreNumberCall(core, 'WasmPathForm') === FORM_LINK;

export { readPathAsLink };
