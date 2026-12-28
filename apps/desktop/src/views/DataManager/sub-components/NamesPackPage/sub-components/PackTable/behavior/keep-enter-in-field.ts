/* @layer renderer-components @kind logic */
import type { KeyboardEvent } from 'react';

const keepEnterInField = (event: KeyboardEvent<HTMLElement>): void => {
  if (event.key === 'Enter' && event.target instanceof HTMLInputElement) event.preventDefault();
};

export { keepEnterInField };
