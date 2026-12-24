/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { namesFromPatchedSet, packFromProposals, slugPackId } from '@rotp/languages';
import { getLanguageSet } from '@app/storage/languages-store';
import { keepNamesPack } from '@app/storage/names-packs-store';
import { usePackWork, useReplaceQuestion } from '../../../pack-work';
import { PACK_VERSION } from '../NamesFromPatch.constants';
import type { Compared, NamesFromPatchParams } from '../NamesFromPatch.type';
import { patchReason } from './patch-reason';

const useNamesFromPatch = ({ open, onSaved }: NamesFromPatchParams) => {
  const t = useT();
  const [baseId, setBaseId] = useState<string | null>(null);
  const [patchId, setPatchId] = useState<string | null>(null);
  const [compared, setCompared] = useState<Compared | null>(null);
  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set());
  const [title, setTitle] = useState('');
  const { busy, status, clear, run } = usePackWork();
  const { ask, question } = useReplaceQuestion();

  useEffect(() => { if (open) clear(); }, [open, clear]);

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

  const reason = patchReason({ baseId, patchId, compared, picked, title });
  const ready = reason === null && picked.size > 0;

  const save = useCallback(async (): Promise<void> => {
    if (!compared || !ready) return;
    await run(async () => {
      const { base, patch, found } = compared;
      const meta = {
        id: slugPackId(title), title: title.trim(), author: patch.author ?? '', version: PACK_VERSION, description: '', source: patch.name,
      };
      const pack = packFromProposals(base, found.proposals.filter((one) => picked.has(one.key)), meta);
      const id = await keepNamesPack(pack, ask);
      if (id === null) return null;
      onSaved(id);
      return t('data-manager:package-names.saved', { name: pack.title });
    });
  }, [compared, ready, title, picked, run, ask, onSaved, t]);

  return {
    baseId, setBaseId, patchId, setPatchId, found: compared?.found ?? null, picked, toggle, title, setTitle,
    ready, reason, question, busy, status, save,
  };
};

export { useNamesFromPatch };
