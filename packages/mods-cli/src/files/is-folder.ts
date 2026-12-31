/* @layer packages @kind logic */
import { stat } from 'node:fs/promises';
import { UseError } from '../say/use-error';

const isFolder = async (path: string): Promise<boolean> => {
  const found = await stat(path).catch(() => null);
  if (found === null) throw new UseError(`There is nothing at ${path}.`);
  return found.isDirectory();
};

export { isFolder };
