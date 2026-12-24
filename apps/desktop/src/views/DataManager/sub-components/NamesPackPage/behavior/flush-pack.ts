/* @layer renderer-components @kind logic */
import { readNamesPack, writeNamesPack } from '@app/storage/names-packs-store';
import { NOTHING_KEPT } from '../NamesPackPage.constants';
import type { FlushState } from '../NamesPackPage.type';
import { isPackBlocked } from './is-pack-blocked';
import { packJournal } from './pack-journal';

const flushPack = async ({ saved, pack, drafts, onSaved }: FlushState): Promise<void> => {
  if (pack === null) return;
  if ((await readNamesPack(pack.id)) === null) {
    packJournal.write(pack.id, NOTHING_KEPT);
    return;
  }
  if (pack === saved || isPackBlocked(pack)) return;
  await writeNamesPack(pack);
  packJournal.write(pack.id, { pack: null, drafts });
  await onSaved();
};

export { flushPack };
