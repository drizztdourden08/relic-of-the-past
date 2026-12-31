/* @layer packages @kind types */
import type { z } from 'zod';
import type { personSchema } from './person-schema';

type PersonFile = z.infer<typeof personSchema>;

interface PersonTile {
  tile: number;
  pixels: Uint8Array;
}

interface PersonPicture {
  colours: readonly number[];
  tiles: readonly PersonTile[];
}

interface ModPerson extends PersonFile {
  picture: PersonPicture;
}

type ModPeople = Readonly<Record<string, ModPerson>>;

export type { ModPeople, ModPerson, PersonFile, PersonPicture, PersonTile };
