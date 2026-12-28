/* @layer renderer-components @kind types */
import type { useTargetFilter } from './useTargetFilter';

type FilterPartProps = { filter: ReturnType<typeof useTargetFilter> };

export type { FilterPartProps };
