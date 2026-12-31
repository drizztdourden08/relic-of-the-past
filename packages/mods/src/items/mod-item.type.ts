/* @layer packages @kind types */
import type { z } from 'zod';
import type { PersonPicture } from '../people/mod-person.type';
import type { itemSchema } from './item-schema';

type ItemFile = z.infer<typeof itemSchema>;

interface ModItem extends ItemFile {
  picture: PersonPicture;
}

type ModItems = Readonly<Record<string, ModItem>>;

export type { ItemFile, ModItem, ModItems };
