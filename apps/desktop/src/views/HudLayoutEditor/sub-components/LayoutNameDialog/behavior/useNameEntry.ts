/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import type { NameEntryInput } from '../LayoutNameDialog.type';

const useNameEntry = (naming: NameEntryInput) => {
  const { request, initialName, problemOf, confirm } = naming;
  const [name, setName] = useState('');
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    setName(initialName);
    setTouched(false);
  }, [initialName, request]);

  const problem = problemOf(name);
  const type = (value: string): void => {
    setName(value);
    setTouched(true);
  };
  const submit = (): void => {
    setTouched(true);
    if (!problem) confirm(name);
  };

  return { name, problem, shownProblem: touched ? problem : null, type, submit };
};

export { useNameEntry };
