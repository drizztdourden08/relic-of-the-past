/* @layer shared-game-data @kind logic */
import { OUTDOOR_DOOR_FILES } from './outdoor-doors.constants';
import type { OutdoorDoor } from './outdoor-doors.type';

const outdoorDoorsOf = (area: number): OutdoorDoor[] => {
  const file = Object.values(OUTDOOR_DOOR_FILES)[0];
  return (file?.areas[area] ?? []).flatMap(([index, left, top]) => {
    const kind = file?.kinds[index];
    return kind ? [{ kind, left, top }] : [];
  });
};

export { outdoorDoorsOf };
