/* @layer renderer-hooks @kind logic */
import { useMemo } from 'react';
import type { SpriteStudioProps } from '../SpriteStudio.type';
import { studioEntries } from './studio-entries';
import { useBuildingArt } from './useBuildingArt';
import { useGameArt } from './useGameArt';
import { useNamedTargets } from './useNamedTargets';
import { usePackActions } from './usePackActions';
import { useStudioView } from './useStudioView';
import { useTargetFilter } from './useTargetFilter';

const useSpriteStudio = ({ host, targets }: SpriteStudioProps) => {
  const records = useNamedTargets(targets);
  const entries = useMemo(() => studioEntries(records, host.buildings), [host.buildings, records]);
  const view = useStudioView(host.packs, entries);
  const filter = useTargetFilter(entries, view.pack);
  const gameArt = useGameArt(host.loadGameArt, records);
  const buildingArt = useBuildingArt(host.loadBuildingArt, host.buildings);
  const actions = usePackActions(host, view.pack, view.selectPack);

  return { host, entries, view, filter, gameArt, buildingArt, actions };
};

export { useSpriteStudio };
