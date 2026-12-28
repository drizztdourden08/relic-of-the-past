/* @layer renderer-app @kind logic */
import type { TrackerArea } from '@rotp/stream-views';
import { AREA_ROOM } from '../ChecksRoute.constants';

const areaWidth = (areas: readonly TrackerArea[]): number =>
  areas.reduce((most, { name }) => Math.max(most, name.length), 0) * AREA_ROOM.letter + AREA_ROOM.counts;

export { areaWidth };
