/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { StudioBuilding, StudioEntry } from '../SpriteStudio.type';
import { byName } from './by-name';

const studioEntries = (targets: readonly SpriteTargetRecord[], buildings: readonly StudioBuilding[]): StudioEntry[] => {
  const sprites = targets.map((target): StudioEntry => ({ id: target.id, name: target.name, kind: target.kind, screens: target.screens, target }));
  return [
    ...sprites.filter(({ kind }) => kind !== 'item').sort(byName),
    ...sprites.filter(({ kind }) => kind === 'item'),
    ...buildings.map((building): StudioEntry => ({ ...building, kind: 'building', target: null })),
  ];
};

export { studioEntries };
