/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getPlatform, useT } from '@drizztdourden08/brock-react';
import { RNAMES_EXTENSION, slugPackId, writeNamePack } from '@rotp/languages';
import type { LanguageSet, PackScope } from '@rotp/languages';
import { keepNamesPack } from '@app/storage/names-packs-store';
import { usePackWork, useReplaceQuestion } from '../../pack-work';
import type { PackageNamesParams } from '../PackageNamesDialog.type';
import { buildPack } from './build-pack';
import { countNames } from './count-names';
import { countOwnNames } from './count-own-names';
import { packageReason } from './package-reason';
import { usePackageSources } from './usePackageSources';

const usePackageNames = ({ open, initialSetId, onSaved }: PackageNamesParams) => {
  const t = useT();
  const [setId, setSetId] = useState<string | null>(initialSetId);
  const [title, setTitle] = useState('');
  const [scope, setScope] = useState<PackScope>('changed');
  const [includeOwn, setIncludeOwn] = useState(true);
  const { busy, status, clear, run: work } = usePackWork();
  const { ask, question } = useReplaceQuestion();

  useEffect(() => { if (open) { setSetId(initialSetId); clear(); } }, [open, initialSetId, clear]);

  const { set, extraSets, addSet, removeSet } = usePackageSources({ open, setId, setTitle });

  const counts = useMemo(() => ({
    changed: set ? countNames(set, 'changed') : 0,
    all: set ? countNames(set, 'all') : 0,
    own: set ? countOwnNames(set) : 0,
  }), [set]);
  const reason = packageReason({ setId, set, title, count: counts[scope], all: counts.all });
  const ready = set !== null && reason === null;
  const fileName = `${slugPackId(title)}.${RNAMES_EXTENSION}`;

  const run = useCallback(async (task: (source: LanguageSet) => Promise<string | null>): Promise<void> => {
    if (set && ready) await work(() => task(set));
  }, [set, ready, work]);

  const exportFile = useCallback(() => run(async (source) => {
    const pack = buildPack(source, { title, scope, includeOwn, extraSets });
    const name = `${pack.id}.${RNAMES_EXTENSION}`;
    const result = await getPlatform().filePicker.saveFile({ name, bytes: await writeNamePack(pack), extensions: [RNAMES_EXTENSION] });
    return result.saved ? t('data-manager:package-names.exported', { name: result.name ?? name }) : result.error ?? null;
  }), [run, title, scope, includeOwn, extraSets, t]);

  const saveToApp = useCallback(() => run(async (source) => {
    const pack = buildPack(source, { title, scope, includeOwn, extraSets });
    const id = await keepNamesPack(pack, ask);
    if (id === null) return null;
    onSaved(id);
    return t('data-manager:package-names.saved', { name: pack.title });
  }), [run, title, scope, includeOwn, extraSets, ask, onSaved, t]);

  return {
    setId, setSetId, set, extraSets, addSet, removeSet, title, setTitle, scope, setScope, includeOwn, setIncludeOwn,
    counts, ready, reason, question, fileName, busy, status, exportFile, saveToApp,
  };
};

export { usePackageNames };
