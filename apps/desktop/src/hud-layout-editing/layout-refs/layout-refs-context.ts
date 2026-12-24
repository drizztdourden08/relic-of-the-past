/* @layer renderer-components @kind logic */
import { createContext } from 'react';
import { EMPTY_REFS } from './layout-refs.constants';
import type { LayoutRefs } from './layout-refs.type';

const LayoutRefsContext = createContext<LayoutRefs>(EMPTY_REFS);

export { LayoutRefsContext };
