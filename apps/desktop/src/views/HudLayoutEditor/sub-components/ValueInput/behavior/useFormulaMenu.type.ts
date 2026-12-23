/* @layer renderer-components @kind types */
import type { useValueEditing } from './useValueEditing';

type UseFormulaMenuParams = Pick<
  ReturnType<typeof useValueEditing>,
  'inputRef' | 'draft' | 'text' | 'prefix' | 'setDraft' | 'setMenuOpen' | 'setPrefix' | 'commit' | 'put'
>;

export type { UseFormulaMenuParams };
