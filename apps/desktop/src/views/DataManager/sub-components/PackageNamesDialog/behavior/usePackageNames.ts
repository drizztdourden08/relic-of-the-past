/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getPlatform, useT } from '@drizztdourden08/brock-react';
import { RNAMES_EXTENSION, pickFreePackId, slugPackId, writeNamePack } from '@rotp/languages';
import type { LanguageSet, PackScope } from '@rotp/languages';
import { getLanguageSet } from '@app/storage/languages-store';
import { writeNamesPack } from '@app/storage/names-packs-store';
import { platformFiles } from '@app/storage/platform-files';
import { buildPack, canPackage, countNames, countOwnNames } from './build-pack';

type PackageNamesParams = { open: boolean; initialSetId: string | null; onSaved: (id: string) => void };

const usePackageNames = ({ open, initialSetId, onSaved }: PackageNamesParams) => {
  const t = useT();
  const [setId, setSetId] = useState<string | null>(initialSetId);
  const [set, setSet] = useState<LanguageSet | null>(null);
  const [extraSets, setExtraSets] = useState<LanguageSet[]>([]);
  const [title, setTitle] = useState('');
  const [scope, setScope] = useState<PackScope>('changed');
  const [includeOwn, setIncludeOwn] = useState(true);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => { if (open) { setSetId(initialSetId); setStatus(null); } }, [open, initialSetId]);

  useEffect(() => {
    let live = true;
    setSet(null);
    setExtraSets([]);
    if (!open || !setId) return undefined;
    void getLanguageSet(setId).then((next) => {
      if (!live || !next) return;
      setSet(next);
      setTitle((prev) => prev || t('data-manager:package-names.default-title', { name: next.name }));
    }).catch(() => undefined);
    return () => { live = false; };
  }, [open, setId, t]);

  const addSet = useCallback((id: string) => {
    void getLanguageSet(id).then((next) => {
      if (next && canPackage(next)) setExtraSets((prev) => (prev.some((one) => one.id === id) ? prev : [...prev, next]));
    }).catch(() => undefined);
  }, []);
  const removeSet = useCallback((id: string) => setExtraSets((prev) => prev.filter((one) => one.id !== id)), []);

  const counts = useMemo(() => ({
    changed: set ? countNames(set, 'changed') : 0,
    all: set ? countNames(set, 'all') : 0,
    own: set ? countOwnNames(set) : 0,
  }), [set]);
  const ready = set !== null && canPackage(set) && title.trim() !== '' && counts[scope] > 0;
  const fileName = `${slugPackId(title)}.${RNAMES_EXTENSION}`;

  const run = useCallback(async (work: (source: LanguageSet) => Promise<string | null>): Promise<void> => {
    if (!set || !ready) return;
    setBusy(true);
    setStatus(null);
    try {
      setStatus(await work(set));
    } catch (err) {
      setStatus(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }, [set, ready]);

  const exportFile = useCallback(() => run(async (source) => {
    const pack = buildPack(source, { title, scope, includeOwn, extraSets });
    const name = `${pack.id}.${RNAMES_EXTENSION}`;
    const result = await getPlatform().filePicker.saveFile({ name, bytes: await writeNamePack(pack), extensions: [RNAMES_EXTENSION] });
    return result.saved ? t('data-manager:package-names.exported', { name: result.name ?? name }) : result.error ?? null;
  }), [run, title, scope, includeOwn, extraSets, t]);

  const saveToApp = useCallback(() => run(async (source) => {
    const pack = buildPack(source, { title, scope, includeOwn, extraSets });
    const id = await pickFreePackId(platformFiles(), pack.id);
    await writeNamesPack({ ...pack, id });
    onSaved(id);
    return t('data-manager:package-names.saved', { name: pack.title });
  }), [run, title, scope, includeOwn, extraSets, onSaved, t]);

  return {
    setId, setSetId, set, extraSets, addSet, removeSet, title, setTitle, scope, setScope, includeOwn, setIncludeOwn,
    counts, ready, fileName, busy, status, exportFile, saveToApp,
  };
};

export { usePackageNames };
