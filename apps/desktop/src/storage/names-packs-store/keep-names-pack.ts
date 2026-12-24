/* @layer renderer-lib @kind logic */
import { isNamePresetId } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { addNamesPack } from './add-names-pack';
import type { AskReplace } from './names-packs-store.type';
import { readNamesPack } from './read-names-pack';
import { sameNames } from './same-names';
import { writeNamesPack } from './write-names-pack';

const keepNamesPack = async (pack: NamePack, ask: AskReplace, license = ''): Promise<string | null> => {
  const existing = await readNamesPack(pack.id);
  if (!existing) return addNamesPack(pack, license);
  if (isNamePresetId(pack.id)) return sameNames(pack, existing) ? pack.id : addNamesPack(pack, license);
  const choice = await ask(existing.title);
  if (choice === null) return null;
  if (choice === 'both') return addNamesPack(pack, license);
  await writeNamesPack(pack, license);
  return pack.id;
};

export { keepNamesPack };
