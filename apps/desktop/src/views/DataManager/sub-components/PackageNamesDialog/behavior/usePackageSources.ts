/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { LanguageSet } from '@rotp/languages';
import { getLanguageSet } from '@app/storage/languages-store';
import type { PackageSourcesParams } from '../PackageNamesDialog.type';
import { canPackage } from './can-package';
import { withExtraSet } from './with-extra-set';

const usePackageSources = ({ open, setId, setTitle }: PackageSourcesParams) => {
  const t = useT();
  const [set, setSet] = useState<LanguageSet | null>(null);
  const [extraSets, setExtraSets] = useState<LanguageSet[]>([]);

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
  }, [open, setId, setTitle, t]);

  const addSet = useCallback((id: string) => {
    void getLanguageSet(id).then((next) => {
      if (next && canPackage(next)) setExtraSets((prev) => withExtraSet(prev, id, next));
    }).catch(() => undefined);
  }, []);
  const removeSet = useCallback((id: string) => setExtraSets((prev) => prev.filter((one) => one.id !== id)), []);

  return { set, extraSets, addSet, removeSet };
};

export { usePackageSources };
