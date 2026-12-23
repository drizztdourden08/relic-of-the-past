/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getPlatform, useT } from '@drizztdourden08/brock-react';
import { RNAMES_EXTENSION, pickFreePackId, slugPackId, writeNamePack } from '@rotp/languages';
import type { LanguageSet, PackScope } from '@rotp/languages';
import { writeNamesPack } from '@app/storage/names-packs-store';
import { platformFiles } from '@app/storage/platform-files';
import type { PackageNamesParams } from '../PackageNamesDialog.type';
import { buildPack } from './build-pack';
import { canPackage } from './can-package';
import { countNames } from './count-names';
import { countOwnNames } from './count-own-names';
import { usePackageSources } from './usePackageSources';

const usePackageNames = ({ open, initialSetId, onSaved }: PackageNamesParams) => {
  const t = useT();
  const [setId, setSetId] = useState<string | null>(initialSetId);
  const [title, setTitle] = useState('');
  const [scope, setScope] = useState<PackScope>('changed');
  const [includeOwn, setIncludeOwn] = useState(true);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => { if (open) { setSetId(initialSetId); setStatus(null); } }, [open, initialSetId]);

  const { set, extraSets, addSet, removeSet } = usePackageSources({ open, setId, setTitle });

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
