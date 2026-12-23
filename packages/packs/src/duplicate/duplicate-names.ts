/* @layer shared-storage @kind logic */
import { getNamesPack, pickFreePackId, saveNamesPack } from '@rotp/languages';
import type { DuplicateInstalled } from './duplicate.type';

const duplicateNames: DuplicateInstalled = async (files, installedName) => {
  const source = await getNamesPack(files, installedName);
  if (!source) throw new Error(`The names pack "${installedName}" was not found.`);
  const id = await pickFreePackId(files, `${installedName}-copy`);
  await saveNamesPack(files, { ...source, id, title: `${source.title} copy` });
  return { name: id };
};

export { duplicateNames };
