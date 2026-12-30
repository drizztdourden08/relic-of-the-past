/* @layer shared-run @kind logic */
import { callGroupOf } from './call-group-of';
import { EXPORT_NAME } from './call-table.constants';

const unsortedExports = (core: object): string[] => Object.keys(core)
  .flatMap((key) => EXPORT_NAME.exec(key)?.[1] ?? [])
  .filter((name) => callGroupOf(name) === 'unsorted');

export { unsortedExports };
