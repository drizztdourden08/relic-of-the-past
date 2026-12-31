/* @layer packages @kind logic */
import { UseError } from '../say/use-error';

const ID_RE = /^[a-z][a-z0-9-]{2,39}$/;

const idFrom = (folderName: string, given: string | undefined): string => {
  const id = given ?? folderName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^[^a-z]+|-+$/g, '').slice(0, 40);
  if (!ID_RE.test(id)) throw new UseError(`"${id}" cannot be the id of a mod. Give one with --id: 3 to 40 small letters, digits and "-", a letter first.`);
  return id;
};

export { idFrom };
