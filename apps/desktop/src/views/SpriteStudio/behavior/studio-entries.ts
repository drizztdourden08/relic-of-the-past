/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { StudioBuilding, StudioEntry } from '../SpriteStudio.type';

const studioEntries = (targets: readonly SpriteTargetRecord[], buildings: readonly StudioBuilding[]): StudioEntry[] => [
  ...targets.map((target): StudioEntry => ({ id: target.id, name: target.name, kind: target.kind, screens: target.screens, target })),
  ...buildings.map((building): StudioEntry => ({ ...building, kind: 'building', target: null })),
];

export { studioEntries };
