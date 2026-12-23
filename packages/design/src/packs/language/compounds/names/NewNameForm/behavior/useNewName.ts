/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import type { ChangeEvent } from 'react';
import type { NewNameParams } from '../NewNameForm.type';

const useNewName = (params: NewNameParams) => {
  const { keyFor, keyProblem, textProblem, onAdd } = params;
  const [text, setText] = useState('');
  const [typedKey, setTypedKey] = useState<string | null>(null);
  const [tried, setTried] = useState(false);

  const key = typedKey ?? (text.trim() === '' ? '' : keyFor(text));
  const textError = textProblem(text);
  const keyError = keyProblem(key);

  const handleText = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setText(event.currentTarget.value);
  }, []);
  const handleKey = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const typed = event.currentTarget.value.toLowerCase();
    setTypedKey(typed === '' ? null : typed);
  }, []);
  const add = useCallback(() => {
    if (textError === null && keyError === null) onAdd(key, text);
    else setTried(true);
  }, [textError, keyError, onAdd, key, text]);

  return {
    text, key, handleText, handleKey, add,
    textError: tried || text !== '' ? textError : null,
    keyError: typedKey !== null || (tried && textError === null) ? keyError : null,
  };
};

export { useNewName };
