/* @layer renderer-components @kind constants */
import type { LayoutPlace, LayoutRefs } from './layout-refs.type';

const EMPTY_REFS: LayoutRefs = {
  place: 'screen', nodes: [], screenNodes: [], pages: [], panels: [], choices: [], palette: {}, parts: {},
};

const MENU_PLACES: ReadonlySet<LayoutPlace> = new Set(['menu', 'quick', 'files']);

const PLACES: readonly LayoutPlace[] = ['screen', 'notices', 'streamer', 'menu', 'quick', 'files'];

const PAGED_PLACES: ReadonlySet<LayoutPlace> = new Set(['menu', 'files']);

export { EMPTY_REFS, MENU_PLACES, PAGED_PLACES, PLACES };
