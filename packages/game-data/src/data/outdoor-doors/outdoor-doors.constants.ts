/* @layer shared-game-data @kind constants */
import type { OutdoorDoorFile } from './outdoor-doors.type';

const OUTDOOR_DOOR_FILES = import.meta.glob<OutdoorDoorFile>('../../../data/outdoor-doors.json', { eager: true, import: 'default' });

export { OUTDOOR_DOOR_FILES };
