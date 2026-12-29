/* @layer packages @kind logic */
import type { RoomPacket, RoomRules } from './room-race.type';
import { RACE_MODE_KEY } from './room.constants';

const recordOf = (value: unknown): Readonly<Record<string, unknown>> => (typeof value === 'object' && value !== null ? { ...value } : {});

const roomRulesOf = (rules: RoomRules, { cmd, permissions, keys }: RoomPacket): RoomRules => {
  if ((cmd === 'RoomInfo' || cmd === 'RoomUpdate') && permissions !== undefined) {
    const { release, collect } = recordOf(permissions);
    return { ...rules, release: release !== 0, collect: collect !== 0 };
  }
  const raceMode = cmd === 'Retrieved' ? recordOf(keys)[RACE_MODE_KEY] : undefined;
  return raceMode === undefined ? rules : { ...rules, spoiler: raceMode !== 1 && raceMode !== true };
};

export { roomRulesOf };
