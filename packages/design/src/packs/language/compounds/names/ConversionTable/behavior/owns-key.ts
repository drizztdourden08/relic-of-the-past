/* @layer renderer-components @kind logic */
import type { KeyboardEvent } from 'react';

const ownsKey = (event: KeyboardEvent<HTMLElement>): boolean => event.target !== event.currentTarget;

export { ownsKey };
