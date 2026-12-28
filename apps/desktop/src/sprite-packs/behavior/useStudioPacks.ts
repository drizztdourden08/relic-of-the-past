/* @layer renderer-hooks @kind hook */
import { useMemo } from 'react';
import { copyRefusal } from '@rotp/hub-contracts';
import { useInstalledKind } from '@app/hooks/useInstalledKind';
import { useSpriteStudioStore } from '@app/stores/sprite-studio-store';
import type { StudioPack } from '@app/stores/sprite-studio-store';
import { orderedPacks } from '../ordered-packs';

const useStudioPacks = (onIds: readonly string[]): StudioPack[] => {
  const loaded = useSpriteStudioStore((s) => s.loaded);
  const drafts = useSpriteStudioStore((s) => s.drafts);
  const edited = useSpriteStudioStore((s) => s.edited);
  const order = useSpriteStudioStore((s) => s.order);
  const { packFor } = useInstalledKind('sprites', null);

  return useMemo(() => {
    const shown = loaded.map((stored): StudioPack => {
      const pack = drafts[stored.id]?.pack ?? stored;
      const installed = packFor(pack.id);
      return {
        ...pack,
        origin: installed ? 'hookshop' : 'mine',
        on: onIds.includes(pack.id),
        edited: edited.has(pack.id),
        mayRepackage: copyRefusal(installed?.origin.license ?? pack.license) === null,
      };
    });
    return orderedPacks(shown, order, onIds);
  }, [drafts, edited, loaded, onIds, order, packFor]);
};

export { useStudioPacks };
