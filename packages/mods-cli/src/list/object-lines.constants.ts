/* @layer packages @kind constants */
import type { ObjectShape } from '@rotp/mods/reference';

const GROWS: Readonly<Record<ObjectShape['size'], string>> = {
  one: 'size does nothing',
  row: 'larger with each step of size, 0 to 15',
  long: 'larger with each step of size, 1 to 15, and 0 stands for 32',
  field: 'size is wider times 4 plus higher, each 0 to 3',
};

export { GROWS };
