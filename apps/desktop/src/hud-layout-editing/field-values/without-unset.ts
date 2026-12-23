/* @layer renderer-components @kind logic */
const withoutUnset = <T extends object>(bag: T): T =>
  Object.fromEntries(Object.entries(bag).filter(([, value]) => value !== undefined)) as T;

export { withoutUnset };
