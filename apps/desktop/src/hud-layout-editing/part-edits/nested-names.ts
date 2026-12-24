/* @layer renderer-components @kind logic */
import { NESTED } from './nested-names.constants';

const nestedNames = (names: ReadonlyMap<string, string>, addresses: readonly string[]): ReadonlyMap<string, string> =>
  new Map([...names, ...addresses.flatMap((address) => {
    const [, head = '', rest = ''] = NESTED.exec(address) ?? [];
    const next = names.get(head);
    return next === undefined ? [] : [[address, `${next}${rest}`] as const];
  })]);

export { nestedNames };
