/* @layer packages @kind logic */
import { MOD_ID_RE } from '@rotp/mods/reference';
import { UseError } from '../say/use-error';

const idFrom = (folderName: string, given: string | undefined): string => {
  const id = given ?? folderName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^[^a-z]+|-+$/g, '').slice(0, 40);
  if (!MOD_ID_RE.test(id)) throw new UseError(`"${id}" cannot be the id of a mod. Give one with --id: 3 to 40 small letters, digits and "-", a letter first.`);
  return id;
};

export { idFrom };
