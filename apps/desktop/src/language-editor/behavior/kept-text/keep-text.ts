/* @layer renderer-components @kind logic */
import { useUnkeptStore } from './useUnkeptStore';

const note = (key: string, kept: boolean): void => {
  const { keys } = useUnkeptStore.getState();
  if (keys.includes(key) !== kept) return;
  useUnkeptStore.setState({ keys: kept ? keys.filter((other) => other !== key) : [...keys, key] });
};

const keepText = (key: string, value: string | null): void => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
    note(key, true);
  } catch {
    note(key, false);
  }
};

export { keepText };
