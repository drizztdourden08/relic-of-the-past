/* @layer renderer-app @kind hook */
import { useEffect, useMemo } from 'react';
import { useInstalledPacks } from '@app/hooks/useInstalledPacks';
import { markSpritePacksChanged } from '@app/stores/sprite-packs-store';

const useInstalledSpriteChanges = (): void => {
  const packs = useInstalledPacks();
  const installed = useMemo(
    () => packs.filter(({ kind }) => kind === 'sprites').map(({ installedName, version }) => `${installedName} ${version}`).join('\n'),
    [packs],
  );

  useEffect(() => { markSpritePacksChanged(); }, [installed]);
};

export { useInstalledSpriteChanges };
