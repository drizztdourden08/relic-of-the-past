/* @layer renderer-hooks @kind hook */
import { useEffect } from 'react';
import { log } from '@app/log-bus';
import { useInstalledPacks } from '@app/hooks/useInstalledPacks';
import { useSpritePacksStore } from '@app/stores/sprite-packs-store';
import { useSpriteStudioStore } from '@app/stores/sprite-studio-store';
import { readStudioPacks } from '../read-studio-packs';

const useStudioReload = (romFile: string): void => {
  const revision = useSpritePacksStore((s) => s.revision);
  const installed = useInstalledPacks();
  const settle = useSpriteStudioStore((s) => s.settle);

  useEffect(() => {
    let live = true;
    const written = useSpriteStudioStore.getState().drafts;
    readStudioPacks(romFile)
      .then((loaded) => { if (live) settle(loaded, written); })
      .catch((err: unknown) => { log.error(`[SpritePacks] The sprite packs could not be listed: ${String(err)}`); });
    return () => { live = false; };
  }, [installed, revision, romFile, settle]);
};

export { useStudioReload };
