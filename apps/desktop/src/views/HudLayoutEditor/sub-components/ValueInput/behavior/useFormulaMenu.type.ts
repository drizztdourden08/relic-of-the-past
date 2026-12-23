/* @layer renderer-components @kind types */
import type { useValueEditing } from './useValueEditing';

type UseFormulaMenuParams = Pick<
  ReturnType<typeof useValueEditing>,
  'inputRef' | 'text' | 'prefix' | 'setDraft' | 'setMenuOpen' | 'setPrefix' | 'commit' | 'put'
>;

export type { UseFormulaMenuParams };
