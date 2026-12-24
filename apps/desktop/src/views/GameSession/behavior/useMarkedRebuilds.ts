/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import { hostApi, useBootStore } from '@drizztdourden08/brock-react';
import { saveKeptSets } from '@app/language-editor/behavior/persistence/save-kept-sets';
import { rebuildRoms } from '@app/storage/assets-store';

const useMarkedRebuilds = (): void => {
  const ready = useBootStore((s) => s.phase === 'ready');
  useEffect(() => {
    if (!ready) return undefined;
    const rebuild = () => { void rebuildRoms(); };
    const stop = hostApi()?.onAssetsMarked(rebuild);
    void saveKeptSets().then(rebuild);
    return () => { stop?.(); };
  }, [ready]);
};

export { useMarkedRebuilds };
