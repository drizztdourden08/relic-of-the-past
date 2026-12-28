/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { useUnkeptStore } from '@app/language-editor/behavior/kept-text';
import { packErrorText, writeNamesPack } from '@app/storage/names-packs-store';
import { PACK_JOURNAL_PREFIX } from '../NamesPackPage.constants';
import type { PackDraft, PackDraftParams } from '../NamesPackPage.type';
import { isPackBlocked } from './is-pack-blocked';
import { useOpenPack } from './useOpenPack';
import { usePackFlush } from './usePackFlush';

const usePackDraft = ({ packId, revision, onSaved }: PackDraftParams): PackDraft => {
  const textOf = useText();
  const { open, loading, change, keep, drop, undo, settle } = useOpenPack(packId, revision);
  const { saved, pack, drafts } = open;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const unkept = useUnkeptStore(({ keys }) => keys.includes(`${PACK_JOURNAL_PREFIX}${packId}`));
  const dirty = pack !== saved;
  const waiting = Object.keys(drafts).length > 0;
  const blocked = pack !== null && isPackBlocked(pack);

  const save = useCallback(async (): Promise<boolean> => {
    if (pack === null || !dirty) return true;
    if (blocked) return false;
    setSaving(true);
    setError(null);
    try {
      await writeNamesPack(pack);
      settle(pack.id, pack);
      await onSaved();
      return true;
    } catch (err) {
      setError(textOf(packErrorText(err)));
      return false;
    } finally {
      setSaving(false);
    }
  }, [pack, dirty, blocked, settle, onSaved, textOf]);

  usePackFlush({ ...open, onSaved });

  return { pack, drafts, loading, dirty, waiting, unkept, saving, error, change, keep, drop, undo, save };
};

export { usePackDraft };
