/* @layer renderer-components @kind logic */

/** For a tab that edits checks and events, which are not fields: a jump to a field never lands on it. */
const ownsNoField = (): boolean => false;

export { ownsNoField };
