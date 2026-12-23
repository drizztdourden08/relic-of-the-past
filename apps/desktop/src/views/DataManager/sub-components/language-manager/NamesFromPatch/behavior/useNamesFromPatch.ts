/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { namesFromPatchedSet, packFromProposals, pickFreePackId, slugPackId } from '@rotp/languages';
import type { LanguageSet, PatchNames } from '@rotp/languages';
import { getLanguageSet } from '@app/storage/languages-store';
import { writeNamesPack } from '@app/storage/names-packs-store';
import { platformFiles } from '@app/storage/platform-files';
import type { NamesFromPatchParams } from '../NamesFromPatch.type';

const PACK_VERSION = '1.0.0';

type Compared = { base: LanguageSet; patch: LanguageSet; found: PatchNames };

const useNamesFromPatch = ({ open, onSaved }: NamesFromPatchParams) => {
  const t = useT();
  const [baseId, setBaseId] = useState<string | null>(null);
  const [patchId, setPatchId] = useState<string | null>(null);
  const [compared, setCompared] = useState<Compared | null>(null);
  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set());
  const [title, setTitle] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => { if (open) setStatus(null); }, [open]);

  useEffect(() => {
    let live = true;
    setCompared(null);
    setPicked(new Set());
    if (!open || !baseId || !patchId) return undefined;
    void Promise.all([getLanguageSet(baseId), getLanguageSet(patchId)]).then(([base, patch]) => {
      if (!live || !base || !patch) return;
      const found = namesFromPatchedSet(base, patch);
      setCompared({ base, patch, found });
      setPicked(new Set(found.proposals.map((one) => one.key)));
      setTitle((prev) => prev || t('data-manager:package-names.default-title', { name: patch.name }));
    }).catch(() => undefined);
    return () => { live = false; };
  }, [open, baseId, patchId, t]);

  const toggle = useCallback((key: string, on: boolean) => {
    setPicked((prev) => {
      const next = new Set(prev);
      if (on) next.add(key);
      else next.delete(key);
      return next;
    });
  }, []);

  const ready = compared !== null && picked.size > 0 && title.trim() !== '';

  const save = useCallback(async (): Promise<void> => {
    if (!compared || !ready) return;
    setBusy(true);
    setStatus(null);
    try {
      const { base, patch, found } = compared;
      const meta = {
        id: slugPackId(title), title: title.trim(), author: patch.author ?? '', version: PACK_VERSION, description: '', source: patch.name,
      };
      const pack = packFromProposals(base, found.proposals.filter((one) => picked.has(one.key)), meta);
      const id = await pickFreePackId(platformFiles(), pack.id);
      await writeNamesPack({ ...pack, id });
      onSaved(id);
      setStatus(t('data-manager:package-names.saved', { name: pack.title }));
    } catch (err) {
      setStatus(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }, [compared, ready, title, picked, onSaved, t]);

  return {
    baseId, setBaseId, patchId, setPatchId, found: compared?.found ?? null, picked, toggle, title, setTitle, ready, busy, status, save,
  };
};

export { useNamesFromPatch };
