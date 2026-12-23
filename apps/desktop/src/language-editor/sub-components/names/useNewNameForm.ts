/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { nameProblemOf, nameProblemText } from '../../behavior/names';
import type { NamesView } from './names-pane.type';

const useNewNameForm = ({ list, reader }: Pick<NamesView, 'list' | 'reader'>) => {
  const { create, keyState } = list;
  const t = useT();
  const [open, setOpen] = useState(false);

  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);
  const add = useCallback((key: string, text: string) => {
    create(key, text);
    setOpen(false);
  }, [create]);

  const textProblem = useCallback((text: string): string | null => {
    const problem = nameProblemOf(text, reader);
    return problem === null ? null : nameProblemText(t, problem);
  }, [reader, t]);
  const keyProblem = useCallback((key: string): string | null => {
    const state = keyState(key);
    if (state === 'ok') return null;
    return state === 'taken' ? t('language-editor:names.new-taken') : t('language-names:key-shape');
  }, [keyState, t]);

  return { open, show, hide, add, textProblem, keyProblem };
};

export { useNewNameForm };
