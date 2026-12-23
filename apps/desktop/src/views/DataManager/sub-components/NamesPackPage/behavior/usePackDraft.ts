/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import type { NamePack } from '@rotp/languages';
import { packErrorText, readNamesPack, writeNamesPack } from '@app/storage/names-packs-store';
import type { PackDraft, PackDraftParams, PackEdit } from '../NamesPackPage.type';
import { isPackBlocked } from './is-pack-blocked';
import { usePackFlush } from './usePackFlush';

const usePackDraft = ({ packId, revision, onSaved }: PackDraftParams): PackDraft => {
  const textOf = useText();
  const [saved, setSaved] = useState<NamePack | null>(null);
  const [pack, setPack] = useState<NamePack | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dirty = pack !== saved;
  const blocked = pack !== null && isPackBlocked(pack);

  useEffect(() => {
    let live = true;
    void readNamesPack(packId).catch(() => null).then((read) => {
      if (!live) return;
      setSaved(read);
      setPack(read);
      setLoading(false);
    });
    return () => { live = false; };
  }, [packId, revision]);

  const change = useCallback((edit: PackEdit) => {
    setPack((current) => (current === null ? null : edit(current)));
  }, []);
  const undo = useCallback(() => setPack(saved), [saved]);

  const save = useCallback(async (): Promise<boolean> => {
    if (pack === null || !dirty) return true;
    if (blocked) return false;
    setSaving(true);
    setError(null);
    try {
      await writeNamesPack(pack);
      setSaved(pack);
      await onSaved();
      return true;
    } catch (err) {
      setError(textOf(packErrorText(err)));
      return false;
    } finally {
      setSaving(false);
    }
  }, [pack, dirty, blocked, onSaved, textOf]);

  usePackFlush({ saved, pack, onSaved });

  return { pack, loading, dirty, blocked, saving, error, change, undo, save };
};

export { usePackDraft };
