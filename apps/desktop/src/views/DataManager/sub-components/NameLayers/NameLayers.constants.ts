/* @layer renderer-components @kind constants */
import type { LayerState } from './NameLayers.type';

const EMPTY_LAYER_STATE: LayerState = { setName: null, setBase: null, report: null, coverage: {}, loading: true };

export { EMPTY_LAYER_STATE };
