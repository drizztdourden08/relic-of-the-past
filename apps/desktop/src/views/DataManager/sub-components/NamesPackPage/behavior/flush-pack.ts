/* @layer renderer-components @kind logic */
import { readNamesPack, writeNamesPack } from '@app/storage/names-packs-store';
import type { FlushState } from '../NamesPackPage.type';
import { isPackBlocked } from './is-pack-blocked';

const flushPack = async ({ saved, pack, onSaved }: FlushState): Promise<void> => {
  if (pack === null || pack === saved || isPackBlocked(pack)) return;
  if ((await readNamesPack(pack.id)) === null) return;
  await writeNamesPack(pack);
  await onSaved();
};

export { flushPack };
