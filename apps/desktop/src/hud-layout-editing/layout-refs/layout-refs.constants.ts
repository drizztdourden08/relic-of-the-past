/* @layer renderer-components @kind constants */
import type { LayoutPlace, LayoutRefs } from './layout-refs.type';

const EMPTY_REFS: LayoutRefs = {
  place: 'screen', nodes: [], screenNodes: [], pages: [], panels: [], choices: [], palette: {}, parts: {},
};

const MENU_PLACES: ReadonlySet<LayoutPlace> = new Set(['menu', 'quick']);

const PLACES: readonly LayoutPlace[] = ['screen', 'notices', 'streamer', 'menu', 'quick'];

export { EMPTY_REFS, MENU_PLACES, PLACES };
