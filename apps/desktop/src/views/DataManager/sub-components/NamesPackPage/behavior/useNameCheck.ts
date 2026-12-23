/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { nameProblemOf, nameProblemText } from '@app/language-editor/behavior/names';

const useNameCheck = () => {
  const t = useT();
  return useCallback((text: string): string | null => {
    const problem = nameProblemOf(text, null);
    return problem === null ? null : nameProblemText(t, problem);
  }, [t]);
};

export { useNameCheck };
