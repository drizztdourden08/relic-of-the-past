/* @layer renderer-components @kind hook */
import { useContext } from 'react';
import { LayoutRefsContext } from './layout-refs-context';
import type { LayoutRefs } from './layout-refs.type';

const useLayoutRefs = (): LayoutRefs => useContext(LayoutRefsContext);

export { useLayoutRefs };
