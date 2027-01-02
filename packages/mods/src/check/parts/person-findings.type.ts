/* @layer packages @kind types */
import type { ModFiles, ModLines } from '../../read/read-mod.type';
import type { itemSchema } from '../../items/item-schema';
import type { personSchema } from '../../people/person-schema';

interface OwnThings {
  names: readonly string[];
  fileOf: (name: string) => string;
  pictureOf: (name: string) => string;
  schema: typeof itemSchema | typeof personSchema;
  read: (files: ModFiles, id: string, given: { names: readonly string[]; lines: ModLines }) => Promise<unknown>;
}

export type { OwnThings };
