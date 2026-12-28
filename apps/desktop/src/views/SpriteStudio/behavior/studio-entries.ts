/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { ENTRY_TABS, TAB_KINDS } from '../SpriteStudio.constants';
import type { StudioBuilding, StudioEntry } from '../SpriteStudio.type';
import { byName } from './by-name';

const studioEntries = (targets: readonly SpriteTargetRecord[], buildings: readonly StudioBuilding[]): StudioEntry[] => {
  const entries = [
    ...targets.map((target): StudioEntry => ({ id: target.id, name: target.name, kind: target.kind, screens: target.screens, target })),
    ...buildings.map((building): StudioEntry => ({ ...building, kind: 'building', target: null })),
  ];
  return ENTRY_TABS.flatMap((tab) => {
    const kind = TAB_KINDS[tab];
    const own = kind === null ? [] : entries.filter((entry) => entry.kind === kind);
    return kind === 'item' ? own : own.sort(byName);
  });
};

export { studioEntries };
