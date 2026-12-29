/* @layer renderer-lib @kind logic */
import type { WorldMark } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import { NO_SPOT } from './world-page.constants';

const startOf = (marks: readonly WorldMark[]): { x: number; y: number } =>
  marks.find(({ isChosen }) => isChosen) ?? marks.find(({ kind }) => kind === 'hero') ?? NO_SPOT;

export { startOf };
