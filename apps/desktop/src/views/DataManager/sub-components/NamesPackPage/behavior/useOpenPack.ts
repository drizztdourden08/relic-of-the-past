/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { readNamesPack } from '@app/storage/names-packs-store';
import { NO_CELL_DRAFTS, NO_OPEN_PACK } from '../NamesPackPage.constants';
import type { PackEdit } from '../NamesPackPage.type';
import type { OpenPack, PackCell } from '../pack-cells.type';
import { cellIdOf } from './cell-id-of';
import { draftsInPack } from './drafts-in-pack';
import { packJournal } from './pack-journal';

const openPack = async (packId: string): Promise<OpenPack> => {
  const saved = await readNamesPack(packId).catch(() => null);
  if (saved === null) return NO_OPEN_PACK;
  const { pack, drafts } = packJournal.read(packId);
  return { saved, pack: pack ?? saved, drafts: draftsInPack(pack ?? saved, drafts) };
};

const useOpenPack = (packId: string, revision: number) => {
  const [open, setOpen] = useState<OpenPack>(NO_OPEN_PACK);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let live = true;
    void openPack(packId).then((next) => {
      if (!live) return;
      setOpen(next);
      setLoading(false);
    });
    return () => { live = false; };
  }, [packId, revision]);
  useEffect(() => {
    const { saved, pack, drafts } = open;
    if (saved !== null) packJournal.write(packId, { pack: pack === saved ? null : pack, drafts });
  }, [packId, open]);

  const change = useCallback((edit: PackEdit) => setOpen((current) => {
    if (current.pack === null) return current;
    const pack = edit(current.pack);
    return { ...current, pack, drafts: draftsInPack(pack, current.drafts) };
  }), []);
  const keep = useCallback((cell: PackCell) => setOpen((current) => (
    { ...current, drafts: { ...current.drafts, [cellIdOf(cell)]: cell } }
  )), []);
  const drop = useCallback((id: string) => setOpen((current) => (
    { ...current, drafts: Object.fromEntries(Object.entries(current.drafts).filter(([one]) => one !== id)) }
  )), []);
  const undo = useCallback(() => setOpen((current) => ({ ...current, pack: current.saved, drafts: NO_CELL_DRAFTS })), []);
  const settle = useCallback((id: string, saved: OpenPack['saved']) => {
    setOpen((current) => (current.pack?.id === id ? { ...current, saved } : current));
  }, []);

  return { open, loading, change, keep, drop, undo, settle };
};

export { useOpenPack };
